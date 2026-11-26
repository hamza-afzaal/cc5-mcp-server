/**
 * Type definitions for CC4 MCP Server.
 */

export interface CC4Avatar {
  name: string;
  id: string;
  type: string;
}

export interface MorphEntry {
  id: string;
  display_name: string;
}

export interface MorphCatalog {
  [category: string]: MorphEntry[];
}

export interface MorphSetRequest {
  morph_id: string;
  /** Morph blend weight. Valid range: -1..1 (negative values shrink the feature, positive enlarge it). */
  value: number;
}

export interface ActiveMorph {
  id: string;
  display_name: string;
  category: string;
  value: number;
}

export interface AvatarInfo {
  name: string;
  id: string | number;
  avatar_type?: number;
  generation?: number;
  /** "CC4Standard" | "CC4Extended" | "Traditional" | "None" | raw value. */
  facial_profile?: string | null;
  skin_bone_count?: number;
  subdiv_level?: number;
  materials?: { total: number; per_mesh: Record<string, number> };
  items?: { clothes: string[]; hair: string[]; accessories: string[] };
  active_morphs?: ActiveMorph[];
  /** Per-field read failures (the rest of the info is still valid). */
  errors?: Record<string, string>;
}

export interface CC4Response<T = unknown> {
  result?: T;
  error?: string;
}

export interface OperationResult {
  success: boolean;
  error?: string;
}

export interface CreateAvatarResult extends OperationResult {
  name?: string;
}

export interface DeleteAvatarResult extends OperationResult {
  removed?: string[];
}

export interface CaptureResult extends OperationResult {
  warning?: string;
  path?: string;
  base64?: string;
}

export interface CameraInfo {
  name: string;
  position: { x: number; y: number; z: number };
  focal_length: number;
  error?: string;
}

export interface FocalLengthResult extends OperationResult {
  focal_length?: number;
}

export interface LightInfo {
  name: string;
  id: number;
  type: string;
}

export interface LightColorResult extends OperationResult {
  light?: string;
}

export interface LightDetailInfo {
  name: string;
  type: string;
  color: { r: number; g: number; b: number } | null;
  multiplier: number | null;
  active?: boolean | null;
  cast_shadow?: boolean | null;
  darken_shadow_strength?: number | null;
  range?: number | null;
  error?: string;
}

export interface LightMultiplierResult extends OperationResult {
  light?: string;
  multiplier?: number;
}

export interface LightActiveResult extends OperationResult {
  light?: string;
  active?: boolean;
}

export interface LightShadowResult extends OperationResult {
  light?: string;
  cast_shadow?: boolean;
  darken_shadow_strength?: number;
}

export interface VisualSettings extends OperationResult {
  ambient?: { r: number; g: number; b: number } | null;
  ibl_enabled?: boolean | null;
}

export interface SetAmbientResult extends OperationResult {
  ambient?: { r: number; g: number; b: number };
}

export interface SetIblResult extends OperationResult {
  ibl_enabled?: boolean;
  loaded_image?: string | null;
}

export interface ExpressionInfo {
  [group: string]: string[];
}

export interface ResetMorphsResult extends OperationResult {
  reset_count?: number;
}

export interface MaterialInfo {
  success?: boolean;
  meshes: Record<string, string[]>;
}

export interface DiffuseColor {
  r: number;
  g: number;
  b: number;
  error?: string;
}

export interface SetDiffuseColorResult extends OperationResult {
  mesh?: string;
  material?: string;
}

/** CC4's texture colour adjustment: hue, saturation, brightness, contrast, cyan, magenta, yellow (-100..100, 0 = unchanged). */
export interface TextureColorAdjust {
  hue?: number;
  saturation?: number;
  brightness?: number;
  contrast?: number;
  cyan?: number;
  magenta?: number;
  yellow?: number;
}

export interface SetTextureColorResult extends OperationResult {
  mesh?: string;
  material?: string;
  /** Values read back from CC4: [hue, saturation, brightness, contrast, cyan, magenta, yellow]. */
  values?: number[];
}

export interface ShaderParameters extends OperationResult {
  mesh?: string;
  material?: string;
  shader?: string | null;
  parameters?: Record<string, number[]>;
}

export interface SetTextureWeightResult extends OperationResult {
  mesh?: string;
  material?: string;
  channel?: TextureChannel;
}

export interface SetOpacityResult extends OperationResult {
  mesh?: string;
  material?: string;
  /** CC4's opacity weight, 0..100 */
  opacity?: number;
}

export interface SetShaderParameterResult extends OperationResult {
  mesh?: string;
  material?: string;
  parameter?: string;
  values?: number[];
}

// --- Content Management (Tier 1) ---

export interface ClothingItem {
  name: string;
  id: number;
  type: string;
}

export interface HairItem {
  name: string;
  id: number;
  type: string;
}

export interface AccessoryItem {
  name: string;
  id: number;
}

export interface RemoveItemResult extends OperationResult {
  removed?: string;
}

// --- Convenience Color Shortcuts (Tier 3) ---

export interface ColorResult extends OperationResult {
  applied_to?: string[];
}

// --- FBX export ---

export interface ExportFbxOptions {
  target_tool?: "UE5" | "Default" | "Maya" | "Unity" | "Unreal";
  sub_d_level?: 0 | 1 | 2;
  include_current_pose?: boolean;
  delete_hidden_faces?: boolean;
  use_smooth_mesh?: boolean;
  remove_eyelash?: boolean;
  remove_tearline_occlusion?: boolean;
  /** "Embed Textures" — bundle textures into the FBX. */
  embed_textures?: boolean;
  /** FBX Options: true = "Mesh and Motion" (default), false = "Mesh" only. */
  export_motion?: boolean;
  /** Include Motion frame rate (e.g. 30). Maps to RLPy.RFps.Fps{n}. */
  fps?: number;
  /** Include Motion frame range [start, end]. Omit for "All". */
  motion_range?: [number, number];
  /** "Convert Image Format" (TIF -> PNG). */
  convert_image_format?: boolean;
  /** "Max Texture Size" in pixels (0 = original). */
  texture_size?: number;
  /** EExportFbxOptions3_ExportJson — the JSON sidecar CCiC Unity Tools needs. */
  export_json?: boolean;
  /** Motion file exported with the avatar (SetIncludeMotionPath). */
  include_motion_path?: string;
  /** Skeleton + animation only (EExportFbxOptions_RemoveAllMesh). */
  motion_only?: boolean;
  /** EExportFbxOptions2_ResetBoneScale: bake bone scales into the mesh (all bones exported at scale 1). */
  reset_bone_scale?: boolean;
  /** EExportFbxOptions_ExportPbrTextureAsImageIn*: per-material texture folder with the custom-shader maps. */
  pbr_texture_layout?: "format_directory" | "one_directory" | "diffuse_layer" | "";
}

export interface ExportFbxResult extends OperationResult {
  path?: string;
  flags?: number;
  flags2?: number;
  flags3?: number;
  size_bytes?: number;
  notes?: string[];
  target_tool?: string;
  /** HD Character Subdivision Level actually applied (SetExportLevel). */
  export_level?: number;
  /** Whether motion was included ("Mesh and Motion"). */
  export_motion?: boolean;
  /** Motion frame rate actually applied. */
  fps?: number;
  /** Motion frame range actually applied. */
  motion_range?: [number, number];
  /** Max texture size actually applied. */
  texture_size?: number;
  /** Whether textures were embedded. */
  embed_textures?: boolean;
  /** Whether image format conversion was applied. */
  convert_image_format?: boolean;
  /** Whether the .json sidecar exists next to the FBX (only when export_json was requested). */
  json_exists?: boolean;
}

// --- Diagnostics ---

export const DIAGNOSTIC_QUERIES = [
  "symbol_search",
  "method_list",
  "signature",
  "enum_values",
  "avatar_type",
  "facial_profile_type",
  "viseme_names",
  "expression_slider_names",
  "skin_bone_count",
  "materials_per_mesh",
  "morph_minmax",
  "image_color",
  "content_files",
  "project_path",
  "face_weights",
] as const;

export type DiagnosticQuery = (typeof DIAGNOSTIC_QUERIES)[number];

// --- Jobs ---

export type JobStatus = "queued" | "running" | "done" | "failed";

export interface JobInfo<T = unknown> {
  job_id: string;
  action: string;
  status: JobStatus;
  submitted_at: number;
  started_at?: number;
  finished_at?: number;
  result?: T;
}


// --- Pipeline (Phase 2) ---

export interface MorphSearchHit {
  id: string;
  display_name: string;
  category: string;
  /** UI default range reported by CC4; not enforced (spike 0). */
  min: number;
  max: number;
}

export interface MorphSearchResult {
  results: MorphSearchHit[];
  total_matches: number;
}

export interface MorphCatalogStatus {
  ready: boolean;
  categories: number;
  morphs: number;
}

/** One entry for set_morphs: a display name (optionally with category) or an internal ID. */
export interface MorphValue {
  display_name?: string;
  id?: string;
  category?: string;
  value: number;
}

export interface AppliedMorph {
  id: string;
  display_name: string;
  requested: number;
  value: number;
  warning?: string;
}

export interface TimelineState {
  frame?: number;
  end_frame?: number;
  end_ms?: number;
}

export interface ApplyMotionResult extends OperationResult, TimelineState {
  path?: string;
  seconds?: number;
  avatar?: string;
}

export interface SetTimeResult extends OperationResult, TimelineState {}

export interface FixEyeElementResult extends OperationResult {
  avatar?: string;
}

export interface ExportObjResult extends OperationResult {
  path?: string;
  axis?: "y" | "z";
  seconds?: number;
  size_bytes?: number;
  /** The .ObjKey files written next to the OBJ (create_morph_slider needs one). */
  checksum_files?: string[];
}

export interface ExportObjOptions {
  axis?: "y" | "z";
  /** usemtl groups, a .mtl and the textures */
  materials?: boolean;
  /** the eyeballs, tear line and eye occlusion too */
  eyes?: boolean;
  /** every body part (eyes, teeth, ...), like the UI's nude bind-pose export: use for custom head sliders */
  full?: boolean;
  /** the worn clothes too */
  clothes?: boolean;
  /** write the .ObjKey checksum create_morph_slider needs (default true) */
  checksum?: boolean;
}

export interface LoadGarmentResult extends OperationResult {
  path?: string;
  seconds?: number;
  added?: { clothes: string[]; hair: string[]; accessories: string[] };
  failed_meshes?: string[];
  /** CC4's own status; it reports failure even when the garment loads, so success is judged by what was added */
  status_ok?: boolean;
}

export type TextureChannel = "diffuse" | "normal" | "roughness" | "ao";

export interface LoadTextureResult extends OperationResult {
  mesh?: string;
  material?: string;
  channel?: TextureChannel;
  path?: string;
}

export interface CreateMorphSliderOptions {
  category?: "head" | "body";
  axis?: "y" | "z";
  adjust_bones?: boolean;
}

export interface CreateMorphSliderResult extends OperationResult {
  name?: string;
  category?: string;
  ids?: string[];
  adjust_bones?: boolean;
  seconds?: number;
  avatar?: string;
}

export interface SetFacePoseResult extends OperationResult {
  /** Expressions keyed (all 164 with clear). */
  keyed?: number;
  /** The requested weights as CC4 reads them back at time 0. */
  read_back?: Record<string, number>;
  max_error?: number;
}

export interface SetMorphsResult extends OperationResult {
  applied?: AppliedMorph[];
  problems?: Array<Record<string, unknown>>;
}

export interface SceneItem {
  name: string;
  meshes: string[];
}

export interface ItemList {
  avatar: string;
  clothes: SceneItem[];
  hair: SceneItem[];
  accessories: SceneItem[];
}

export interface LoadItemResult extends OperationResult {
  path?: string;
  seconds?: number;
  avatar?: string | null;
  added?: { clothes: string[]; hair: string[]; accessories: string[] };
}

export interface OpenProjectResult extends OperationResult {
  path?: string;
  seconds?: number;
  current_project?: string | null;
  avatar?: string | null;
}

export interface SaveProjectResult extends OperationResult {
  path?: string;
  previous_project?: string;
  current_project?: string;
  is_current?: boolean;
  size_bytes?: number;
}

export interface LicenseResult extends OperationResult {
  item?: string;
  exportable?: boolean;
}

export interface ViewResult {
  preset: string;
  success: boolean;
  path?: string;
  base64?: string;
  warning?: string;
  error?: string;
  method?: string;
}

export interface CaptureViewsResult extends OperationResult {
  views?: ViewResult[];
}

export interface WorkspaceInfo {
  /** Root folder all bridge output goes to (default <art>/characters). */
  root: string;
  exists?: boolean;
  /** Current character id, or null for _testbench. */
  character: string | null;
  /** Folder that receives bare output names now. */
  folder: string;
}

export type ViewPreset = "full" | "head" | "three_quarter" | "profile" | "side" | "back";
export type LodLevel = "actorbuild" | "lod1" | "lod2";
