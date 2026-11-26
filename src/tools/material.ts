/**
 * Material and texture control tools for CC4.
 */

import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CC4Bridge } from "../cc4-bridge.js";
import { bridgeCall } from "../util.js";

export function registerMaterialTools(server: McpServer, bridge: CC4Bridge) {
  server.tool(
    "get_material_info",
    "List all meshes and their materials on the current avatar. Use this to discover mesh and material names before getting or setting colors.",
    {
      avatar_name: z.string().max(256).optional().describe("Avatar name (optional, defaults to first avatar)"),
    },
    async ({ avatar_name }) => bridgeCall(
      () => bridge.getMaterialInfo(avatar_name),
      (info) => {
        const meshes = info.meshes ?? {};
        const meshNames = Object.keys(meshes);
        if (meshNames.length === 0) {
          return "No meshes found on the avatar. The avatar may not have material data, or GetMeshNames() may not be available in this CC4 version.";
        }
        const lines = meshNames.map(mesh => {
          const mats = meshes[mesh];
          return `- ${mesh}: ${mats.length > 0 ? mats.join(", ") : "(no materials)"}`;
        });
        return `Found ${meshNames.length} mesh(es):\n${lines.join("\n")}`;
      },
    )
  );

  server.tool(
    "get_diffuse_color",
    "Get the diffuse (base) color of a specific material. Use get_material_info first to find valid mesh and material names.",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info)"),
      material_name: z.string().max(256).describe("Material name (from get_material_info)"),
    },
    async ({ mesh_name, material_name }) => bridgeCall(
      () => bridge.getDiffuseColor(mesh_name, material_name),
      (color) => {
        if (color.error) return `Failed: ${color.error}`;
        return `Diffuse color of ${mesh_name}/${material_name}: RGB(${color.r.toFixed(3)}, ${color.g.toFixed(3)}, ${color.b.toFixed(3)})`;
      },
    )
  );

  server.tool(
    "set_diffuse_color",
    "Set the diffuse (base) color of a material. Useful for changing skin tone, clothing color, etc. RGB values are floats 0.0-1.0. Use get_material_info first to find valid mesh and material names.",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info)"),
      material_name: z.string().max(256).describe("Material name (from get_material_info)"),
      r: z.number().min(0).max(1).describe("Red component (0.0-1.0)"),
      g: z.number().min(0).max(1).describe("Green component (0.0-1.0)"),
      b: z.number().min(0).max(1).describe("Blue component (0.0-1.0)"),
    },
    async ({ mesh_name, material_name, r, g, b }) => bridgeCall(
      () => bridge.setDiffuseColor(mesh_name, material_name, r, g, b),
      (result) => result.success
        ? `Diffuse color of ${result.mesh ?? mesh_name}/${result.material ?? material_name} set to RGB(${r}, ${g}, ${b})`
        : `Failed: ${result.error}`,
    )
  );

  const adjust = z.number().min(-100).max(100).optional();
  server.tool(
    "set_texture_color",
    "Colour-adjust a material's diffuse TEXTURE (CC4's texture hue/saturation/brightness/contrast and cyan/magenta/yellow settings), keeping its detail. Use this for hair, brows and clothing; set_diffuse_color is a flat tint that flattens textured hair. Values -100..100, 0 = unchanged; each call sets all seven (omitted = 0). Check with capture_views.",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info)"),
      material_name: z.string().max(256).describe("Material name (from get_material_info)"),
      hue: adjust, saturation: adjust, brightness: adjust, contrast: adjust,
      cyan: adjust, magenta: adjust, yellow: adjust,
    },
    async ({ mesh_name, material_name, ...values }) => bridgeCall(
      () => bridge.setTextureColor(mesh_name, material_name, values),
      (result) => result.success
        ? `Texture colour of ${result.mesh ?? mesh_name}/${result.material ?? material_name} set; CC4 reads back [H,S,B,C,C,M,Y] = [${(result.values ?? []).join(", ")}]`
        : `Failed: ${result.error}`,
    )
  );

  server.tool(
    "load_texture",
    "Load an image from the workspace into a material channel (diffuse, normal, roughness or ao), e.g. a head diffuse baked in Blender onto the CC head UVs. One undo step. Check with capture_views.",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info), e.g. CC_Base_Body"),
      material_name: z.string().max(256).describe("Material name (from get_material_info), e.g. Std_Skin_Head"),
      channel: z.enum(["diffuse", "normal", "roughness", "ao"]).describe("Material channel"),
      image_path: z.string().min(1).max(512).describe("PNG/JPG/TGA inside the workspace (bare names: <character>/exports/)"),
    },
    async ({ mesh_name, material_name, channel, image_path }) => bridgeCall(
      () => bridge.loadTexture(mesh_name, material_name, channel, image_path),
      (result) => result.success
        ? `Loaded ${result.path} into ${result.mesh}/${result.material} ${result.channel}.`
        : `Failed: ${result.error}`,
    )
  );

  server.tool(
    "set_texture_weight",
    "Set the strength of one texture channel of a material, 0..1 (CC4's texture weight; 1 = full). E.g. CC_Base_Body/Std_Skin_Head normal at 0.2 softens the deep brow creases an adult skin scan gives a teen. One undo step. Check with capture_views (the first render after a material change can be stale).",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info), e.g. CC_Base_Body"),
      material_name: z.string().max(256).describe("Material name (from get_material_info), e.g. Std_Skin_Head"),
      channel: z.enum(["diffuse", "normal", "roughness", "ao"]).describe("Material channel"),
      weight: z.number().min(0).max(1).describe("0..1"),
    },
    async ({ mesh_name, material_name, channel, weight }) => bridgeCall(
      () => bridge.setTextureWeight(mesh_name, material_name, channel, weight),
      (result) => result.success
        ? `${result.mesh ?? mesh_name}/${result.material ?? material_name} ${channel} weight set to ${weight}.`
        : `Failed: ${result.error}`,
    )
  );

  server.tool(
    "get_shader_parameters",
    "Get the Digital Human Shader parameters for a material (skin roughness scales, SSS radius/falloff/IOR, micronormal strength, specular, etc.). Each value is a list of floats. Use get_material_info first for valid mesh/material names, then set_shader_parameter to change one.",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info)"),
      material_name: z.string().max(256).describe("Material name (from get_material_info)"),
    },
    async ({ mesh_name, material_name }) => bridgeCall(
      () => bridge.getShaderParameters(mesh_name, material_name),
      (result) => {
        if (!result.success) return `Failed: ${result.error}`;
        const params = result.parameters ?? {};
        const names = Object.keys(params);
        if (names.length === 0) return `${result.material ?? material_name}: no shader parameters (shader: ${result.shader ?? "unknown"}).`;
        const lines = names.map(n => `  - ${n} = [${params[n].map(v => v.toFixed(3)).join(", ")}]`);
        return `Shader '${result.shader ?? "?"}' on ${result.mesh ?? mesh_name}/${result.material ?? material_name} (${names.length} params):\n${lines.join("\n")}`;
      },
    )
  );

  server.tool(
    "set_shader_parameter",
    "Set one Digital Human Shader parameter on a material. Examples: 'Micro Roughness Scale' (skin shininess), 'SSS Radius'/'SSS Falloff' (subsurface scatter), 'MicroNormal Strength' (pore detail), '_Specular'. Discover names + current values with get_shader_parameters; the value list length must match the parameter.",
    {
      mesh_name: z.string().max(256).describe("Mesh name (from get_material_info)"),
      material_name: z.string().max(256).describe("Material name (from get_material_info)"),
      parameter_name: z.string().max(128).describe("Shader parameter name (from get_shader_parameters)"),
      values: z.array(z.number()).min(1).max(16).describe("Float value(s); length must match the parameter"),
    },
    async ({ mesh_name, material_name, parameter_name, values }) => bridgeCall(
      () => bridge.setShaderParameter(mesh_name, material_name, parameter_name, values),
      (result) => result.success
        ? `${result.mesh ?? mesh_name}/${result.material ?? material_name} '${result.parameter ?? parameter_name}' set to [${(result.values ?? values).join(", ")}]`
        : `Failed: ${result.error}`,
    )
  );
}
