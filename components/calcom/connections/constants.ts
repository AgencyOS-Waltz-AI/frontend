export enum ConferencingType {
  ZOOM = 'zoom_video'
  // Add more as needed
}

export const CONNECTION_TYPE_MAP: Record<string, ConferencingType> = {
  zoom: ConferencingType.ZOOM
  // Add more as needed
}
