// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const convertToFormData = (data: Record<string, any>) => {
  const formData = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    formData.append(key, value as string)
  })
  return formData
}


export const convertBytestoMBs = (bytes: number) => {
  const megabytes = bytes / (1024 * 1024);

  return megabytes.toFixed(2) ? megabytes.toFixed(2) + ' MB' : ""; // Output: "0.64 MB"
}