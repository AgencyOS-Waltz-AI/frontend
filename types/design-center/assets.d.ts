export interface AssetListResponse {
  assets: AssetInfo[]
  total_assets: number
}

export interface AssetInfo {
  assetName: string
  totalFiles: number
  assetId: string
}

export interface AssetFileInfo {
  fileId: string
  fileName: string
  fileUrl: string
  fileSize: number
  fileType: string
  extension: string
  updatedAt: string
  createdAt: string
  isLoading: boolean
}

export interface AssetFileListResponse {
  files: AssetFileInfo[]
  totalPages: number
  totalFiles: number
}

export interface CreateAssetFolderResponse {
  message: string
  folderName: string
  assetId: string
}

export interface GeneratePresignedUrlRequest {
  agency_id: string
  asset_id: string
  file_name: string
  file_type: string
}

export interface GeneratePresignedUrlResponse {
  presignedUrl: string
}

export interface CreateAssetFileRequest {
  asset_id: string
  url: string
  type: string
  size: number
  extension: string
  alt?: string
  metadata?: Record<string, unknown>
}

export interface CreateAssetFileResponse {
  id: string
  name: string
  url: string
  size: number
  type: string
  extension: string
  alt: string
  metadata: Record<string, unknown>
  updatedAt: string
  createdAt: string
}

export interface DeleteAssetFileRequest {
  agency_id: string
  asset_id: string
  file_id: string
  file_key: string
}

export interface DeleteAssetFolderRequest {
  agency_id: string
  asset_id: string
}

export interface MoveAssetFileRequest {
  agency_id: string
  source_asset_id: string
  destination_asset_id: string
  asset_file_id: string
  asset_file_key: string
}
