export type RevitFileType = 'RFA' | 'RVT' | 'DWG' | 'IFC' | 'PDF';

export type BimCategory =
  | 'Architecture'
  | 'Structure'
  | 'MEP_Plumbing'
  | 'MEP_HVAC'
  | 'MEP_Electrical'
  | 'Furniture'
  | 'Landscape'
  | 'DrawingSheet'
  | 'ConstructionMethod';

export type LodLevel = 'LOD 200' | 'LOD 300' | 'LOD 350' | 'LOD 400';

export interface BimParameter {
  id: string;
  name: string;
  value: string;
  unit?: string;
  group: 'Dimensions' | 'Materials & Finishes' | 'Identity Data' | 'Electrical' | 'Mechanical' | 'Structural' | 'Phasing';
  isShared?: boolean;
  isInstance?: boolean;
}

export interface FamilyTypeOption {
  typeName: string;
  parameters: BimParameter[];
}

export interface ReviewComment {
  id: string;
  author: string;
  avatar?: string;
  date: string;
  rating: number;
  comment: string;
  revitVersionUsed: string;
}

export interface VersionHistoryItem {
  versionNumber: string;
  releaseDate: string;
  description: string;
  revitCompatibility: string;
}

export interface RevitItem {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  fileType: RevitFileType;
  category: BimCategory;
  categoryNameVi: string;
  revitVersions: string[]; // e.g. ['2021', '2022', '2023', '2024', '2025']
  lod: LodLevel;
  fileSize: string;
  downloadCount: number;
  viewCount: number;
  rating: number;
  ratingCount: number;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  authorItemCount?: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  thumbnailUrl: string;
  galleryUrls?: string[]; // 1 main + 4 sub images (3D, Front, Side, Top)
  tags: string[];
  license: 'Free' | 'Commercial' | 'CC-BY';
  price?: number; // 0 or undefined = Free, >0 = Price in VND
  tier?: 'FREE' | 'PRO' | 'VIP';
  geometryType: 'door' | 'pump' | 'fcu' | 'chair' | 'column' | 'building' | 'light' | 'window' | 'duct' | 'transformer' | 'scaffolding' | 'excavation' | 'crane';
  color3d?: string;
  dimensionsSummary: string; // e.g., "W: 900mm x H: 2200mm x D: 150mm"
  familyTypes: FamilyTypeOption[];
  omniClassCode?: string;
  omniClassName?: string;
  uniclassCode?: string;
  comments: ReviewComment[];
  versionHistory?: VersionHistoryItem[];
  videoTutorialUrl?: string;
  brand?: string; // e.g. Daikin, Panasonic, Mitsubishi, Schneider, ABB, Ebara, Wilo, Grundfos
}

export type UserRole = 'ADMIN' | 'MEMBER';

export interface User {
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  joinedDate: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string; // 'ALL' or BimCategory
  selectedFileType: string; // 'ALL' or RevitFileType
  selectedVersion: string;  // 'ALL' or '2024', etc.
  selectedLod: string;      // 'ALL' or LodLevel
  selectedBrand: string;    // 'ALL' or brand name
  selectedTier: string;     // 'ALL' | 'FREE' | 'PRO' | 'VIP' | 'BUNDLE'
  sortBy: 'popular' | 'latest' | 'rating' | 'downloads';
  licenseFilter: string;    // 'ALL' | 'Free' | 'Commercial'
}
