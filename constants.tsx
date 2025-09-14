export enum AssetType {
  Tile = 'Tile / Losa',
  Object = 'Objeto / Prop',
  Character = 'Personaje / Sprite',
  Background = 'Fondo / Background',
  Icon = 'Icono / UI',
}

export enum Perspective {
  TopDown = 'Top-Down / Cenital',
  Platformer = 'Plataformero / Side-Scroller (2D)',
  Isometric = 'Isométrica',
  Frontal = 'Frontal / UI',
  FlatTopDown = 'Flat Top-Down (Vista de Plano)',
}

export enum ArtStyle {
  Pixel8Bit = 'Pixel Art (8-bit)',
  Pixel16Bit = 'Pixel Art (16-bit)',
  HandDrawn = 'Dibujado a Mano / Cartoon',
  Watercolor = 'Acuarela / Ghibli-esque',
  Realistic = 'Realista / Semi-Realista',
  CelShading = 'Cel-Shading',
  StylizedCartoon = 'Cartoon Estilizado (Contornos Gruesos)',
}

export enum Resolution {
  R16 = '16x16',
  R32 = '32x32',
  R64 = '64x64',
  R256 = '256x256',
  Free = 'Libre',
}

export const assetTypeOptions = Object.values(AssetType);
export const perspectiveOptions = Object.values(Perspective);
export const artStyleOptions = Object.values(ArtStyle);
export const resolutionOptions = Object.values(Resolution);


export const STRUCTURE_LEVELS: { [key: number]: any } = {
  1: {
    task_definition: {
      primary_goal: 'Generate a 2D game asset for an improvised site.',
      asset_tier: 'Level 1 - Improvised Rhino Shelter',
    },
    subject: {
      asset_name: '[asset_name]',
      description: '[asset_description]',
    },
    color_philosophy: {
      primary_palette:
        'Natural, desaturated savanna colors. No special effects or non-natural colors.',
      accent_palette: 'None.',
    },
    level_specific_attributes: {
      materials:
        'Thin acacia branches, loose leaves, and scattered savanna stones.',
      style: 'Completely improvised; a temporary site, not a structure.',
      key_features: [
        'A simple fire pit, marked by a ring of stones, is the central feature.',
        'A disorganized pile of materials (branches for fuel, a few interesting rocks).',
        'There is no shelter, only the bare essentials for the task.',
        "[Add 1-2 specific details relevant to the asset, e.g., 'A single, larger flat stone serves as a workspace', 'A sharpened stick for poking the fire']",
      ],
      overall_feel: 'Primal survival, a temporary starting point.',
    },
    core_art_style: {
      base: 'Stylized cartoon art style with bold, dark outlines.',
      clarity: 'Clean and easily readable look.',
    },
    perspective_and_framing: {
      view: "Strictly flat, non-perspective, 90-degree top-down view (bird's eye).",
      analogy:
        'The asset must look like a 2D map editor tile or a blueprint.',
      shape_and_orientation:
        "The asset's bounding box MUST be a perfect square. Its edges must be perfectly horizontal and vertical.",
      critical_instruction:
        'The result must be a flat square, NOT a rhombus or diamond.',
    },
    negative_prompts: {
      exclusions: 'Do NOT include terrain, grass, dirt, or trees.',
      object_exclusions: 'Do NOT include any people, characters, or animals.',
      perspective_exclusions:
        'Exclude isometric perspective, angled views, diagonal orientations, and 3D shading.',
    },
    technical_specifications: {
      resolution: '256x256px',
      background: 'Transparent PNG',
    },
  },
  2: {
    task_definition: {
      primary_goal: 'Generate a 2D game asset for a basic camp structure.',
      asset_tier: 'Level 2 - Basic Rhino Camp',
    },
    subject: {
      asset_name: '[asset_name]',
      description: '[asset_description]',
    },
    color_philosophy: {
      primary_palette:
        'Unsaturated savanna colors: dry wood, light grey unworked stone, and pale tan dried leaves.',
      accent_palette: 'None.',
    },
    level_specific_attributes: {
      materials: 'Crude logs, raw hides, and unworked stones.',
      style:
        'Improvised but functional; more a designated site than a building.',
      key_features: [
        'A central bonfire or a fire pit with a large stone next to it for hammering.',
        'A simple lean-to shelter made from branches and a stretched rawhide.',
        'A messy pile of materials relevant to the task (e.g., ore, wood, clay).',
        "[Add 1-2 specific details relevant to the asset, e.g., 'A primitive bellows made from animal hide', 'A half-finished spearhead on the ground']",
      ],
      overall_feel: 'Early settlement, practical survival, nascent purpose.',
    },
    core_art_style: {
      base: 'Stylized cartoon art style with bold, dark outlines.',
      clarity: 'Clean and easily readable look.',
    },
    perspective_and_framing: {
      view: "Strictly flat, non-perspective, 90-degree top-down view (bird's eye).",
      analogy:
        'The asset must look like a 2D map editor tile or a blueprint.',
      shape_and_orientation:
        "The asset's bounding box MUST be a perfect square. Its edges must be perfectly horizontal and vertical.",
      critical_instruction:
        'The result must be a flat square, NOT a rhombus or diamond.',
    },
    negative_prompts: {
      exclusions: 'Do NOT include terrain, grass, dirt, or trees.',
      object_exclusions: 'Do NOT include any people, characters, or animals.',
      perspective_exclusions:
        'Exclude isometric perspective, angled views, diagonal orientations, and 3D shading.',
    },
    technical_specifications: {
      resolution: '256x256px',
      background: 'Transparent PNG',
    },
  },
  3: {
    task_definition: {
      primary_goal:
        'Generate a 2D game asset for a consolidated shelter or structure.',
      asset_tier: 'Level 3 - Consolidated Rhino Dwelling',
    },
    subject: {
      asset_name: '[asset_name]',
      description: '[asset_description]',
    },
    color_philosophy: {
      primary_palette:
        'Natural and warm savanna colors. No blue or mystical effects.',
      accent_palette: 'None.',
    },
    level_specific_attributes: {
      materials:
        'Worked savanna wood, a basic stone foundation, and a roof of thick, woven savanna grass or large hides.',
      style: 'Organized but rustic tribal design.',
      key_features: [
        'A controlled fire pit or a simple hearth is visible or implied by a smoke-hole.',
        'A designated work area with some organization is present.',
        'Walls are solid, made of upright logs sealed with dried mud, giving a sense of permanence.',
        "[Add 1-2 specific details relevant to the asset, e.g., 'A simple stone hammer lies on a flat rock', 'A water barrel made from a hollowed log']",
      ],
      overall_feel: 'Community, tradition, self-sufficiency.',
    },
    core_art_style: {
      base: 'Stylized cartoon art style with bold, dark outlines.',
      clarity: 'Clean and easily readable look.',
    },
    perspective_and_framing: {
      view: "Strictly flat, non-perspective, 90-degree top-down view (bird's eye).",
      analogy:
        'The asset must look like a 2D map editor tile or a blueprint.',
      shape_and_orientation:
        "The asset's bounding box MUST be a perfect square. Its edges must be perfectly horizontal and vertical.",
      critical_instruction:
        'The result must be a flat square, NOT a rhombus or diamond.',
    },
    negative_prompts: {
      exclusions: 'Do NOT include terrain, grass, dirt, or trees.',
      object_exclusions: 'Do NOT include any people, characters, or animals.',
      perspective_exclusions:
        'Exclude isometric perspective, angled views, diagonal orientations, and 3D shading.',
    },
    technical_specifications: {
      resolution: '256x256px',
      background: 'Transparent PNG',
    },
  },
  4: {
    task_definition: {
      primary_goal: 'Generate a 2D game asset for a functional structure.',
      asset_tier: 'Level 4 - Functional Rhino Outpost',
    },
    subject: {
      asset_name: '[asset_name]',
      description: '[asset_description]',
    },
    color_philosophy: {
      primary_palette:
        'Predominantly wild savanna colors: browns of cut logs, greys of stone, and ochres of dried mud.',
      accent_palette: 'None, or a very minor hint of blue paint on a single symbol.',
    },
    level_specific_attributes: {
      materials:
        'A balanced mix of cut stone for the foundation and thick savanna wood logs for the walls. A thatched or simple wooden roof.',
      style: 'Functional and sturdy, with the first clear tribal rhino motifs.',
      key_features: [
        'Features a simple clay-and-stone chimney or functional opening for smoke.',
        "Visible tools and orderly work areas appropriate to the building's function.",
        'A subtle rhino horn symbol is carved into a main structural beam.',
        "[Add 1-2 specific details relevant to the asset, e.g., 'A basic stone anvil', 'A pile of charcoal and raw ore nearby']",
      ],
      overall_feel:
        'Utilitarian strength, growing community identity, expansion.',
    },
    core_art_style: {
      base: 'Stylized cartoon art style with bold, dark outlines.',
      clarity: 'Clean and easily readable look.',
    },
    perspective_and_framing: {
      view: "Strictly flat, non-perspective, 90-degree top-down view (bird's eye).",
      analogy:
        'The asset must look like a 2D map editor tile or a blueprint.',
      shape_and_orientation:
        "The asset's bounding box MUST be a perfect square. Its edges must be perfectly horizontal and vertical.",
      critical_instruction:
        'The result must be a flat square, NOT a rhombus or diamond.',
    },
    negative_prompts: {
      exclusions: 'Do NOT include terrain, grass, dirt, or trees.',
      object_exclusions: 'Do NOT include any people, characters, or animals.',
      perspective_exclusions:
        'Exclude isometric perspective, angled views, diagonal orientations, and 3D shading.',
    },
    technical_specifications: {
      resolution: '256x256px',
      background: 'Transparent PNG',
    },
  },
  5: {
    task_definition: {
      primary_goal:
        'Generate a 2D game asset for a generic structure at an advanced stage of development.',
      asset_tier: 'Level 5 - Advanced Rhino Shrine',
    },
    subject: {
      asset_name: '[asset_name]',
      description: '[asset_description]',
    },
    color_philosophy: {
      primary_palette:
        'Dominated by rich wild savanna colors: sturdy ironwood, dressed river stone, and reddish earth tones.',
      accent_palette:
        'Bright blue is used as a minor accent for painted symbols, not a primary color.',
    },
    level_specific_attributes: {
      materials:
        'Reinforced savanna hardwood and dressed stone, with a roof of thick, well-fitted wooden planks.',
      style:
        'Advanced and symbolic tribal architecture with a solid, powerful design.',
      key_features: [
        'Features a tall, efficient stone chimney or well-defined structural elements.',
        'Clear rhino-themed symbols are carved into wood or stone and painted with matte blue pigment.',
        'The construction is robust, symmetrical, and shows intentional design.',
        "[Add 1-2 specific details relevant to the asset, e.g., 'A sturdy anvil on a tree trunk base', 'Organized racks for tools are visible']",
      ],
      overall_feel:
        'Consolidated power, skilled craftsmanship, ancestral knowledge.',
    },
    core_art_style: {
      base: 'Stylized cartoon art style with bold, dark outlines.',
      clarity: 'Clean and easily readable look.',
    },
    perspective_and_framing: {
      view: "Strictly flat, non-perspective, 90-degree top-down view (bird's eye).",
      analogy:
        'The asset must look like a 2D map editor tile or a blueprint.',
      shape_and_orientation:
        "The asset's bounding box MUST be a perfect square. Its edges must be perfectly horizontal and vertical.",
      critical_instruction:
        'The result must be a flat square, NOT a rhombus or diamond.',
    },
    negative_prompts: {
      exclusions: 'Do NOT include terrain, grass, dirt, or trees.',
      object_exclusions: 'Do NOT include any people, characters, or animals.',
      perspective_exclusions:
        'Exclude isometric perspective, angled views, diagonal orientations, and 3D shading.',
    },
    technical_specifications: {
      resolution: '256x256px',
      background: 'Transparent PNG',
    },
  },
  6: {
    task_definition: {
      primary_goal:
        'Generate a 2D game asset for a generic structure at its highest level of spiritual and magical development.',
      asset_tier: 'Level 6 - Mystical Rhino Sanctuary',
    },
    subject: {
      asset_name: '[asset_name]',
      description: '[asset_description]',
    },
    color_philosophy: {
      primary_palette:
        'Rich and deep wild savanna colors are dominant. Think dark, petrified ironwood, sun-baked terracotta, and charcoal-grey granite.',
      accent_palette:
        "Brilliant, glowing mystical blue is used strictly for details. It must appear as an accent on glyphs, flames, and enchantments, but must NOT be the main color of the structure's walls, roof, or foundation.",
    },
    level_specific_attributes: {
      materials:
        'Masterfully worked, petrified savanna hardwood, a foundation of engraved granite, and roofs of iridescent, earthy-toned shingles or polished stone.',
      style:
        'Mystical Rhino-Spiritual architecture and high-level artisanship, grounded in its savanna environment.',
      key_features: [
        'Features mystical blue flames 🔥, either from a chimney, braziers, or magical conduits.',
        'The structure is covered in elaborate glyphs depicting rhino spirits, which glow with blue energy.',
        'Adorned with powerful spiritual totems, rhino horn carvings (in natural bone color), or glowing crystals.',
        "[Add 1-2 specific details relevant to the asset, e.g., 'A large anvil made of glyph-covered granite', 'A ceremonial herb garden is visible outside']",
      ],
      overall_feel:
        'Sacred artisanship, immense power, and a deep, respectful connection to the savanna.',
    },
    core_art_style: {
      base: 'Stylized cartoon art style with bold, dark outlines.',
      clarity: 'Clean and easily readable look.',
    },
    perspective_and_framing: {
      view: "Strictly flat, non-perspective, 90-degree top-down view (bird's eye).",
      analogy:
        'The asset must look like a 2D map editor tile or a blueprint, viewed directly from above with zero camera angle.',
      shape_and_orientation:
        "The asset's bounding box MUST be a perfect square. Its edges must be perfectly horizontal and vertical, aligned with the screen's edges.",
      critical_instruction:
        'This is NOT an isometric, 3/4, or angled perspective. The result must be a flat square, NOT a rhombus or diamond.',
    },
    negative_prompts: {
      exclusions: 'Do NOT include terrain, grass, dirt, trees, or any ground base.',
      object_exclusions:
        "Do NOT include any people, characters, or animals. [Add any object-specific exclusions, e.g., 'Do NOT include weapons on the racks']",
      perspective_exclusions:
        'Exclude isometric perspective, angled views, diagonal orientations, diamond shapes, rhombus shapes, rotated shapes, and 3D shading.',
    },
    technical_specifications: {
      resolution: '256x256px',
      background: 'Transparent PNG',
    },
  },
};
