export const truncateLabel = (label: string, maxLength: number = 8): string => {
    return label.length > maxLength ? `${label.slice(0, maxLength)}...` : label
  }