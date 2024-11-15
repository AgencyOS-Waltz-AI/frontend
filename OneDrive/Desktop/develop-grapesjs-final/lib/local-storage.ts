export const LOCAL_STORAGE_KEY = 'grapesjs_content_'

export const saveToLocalStorage = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY + key, JSON.stringify(data))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export const getFromLocalStorage = (key: string) => {
  try {
    const item = localStorage.getItem(LOCAL_STORAGE_KEY + key)
    return item ? JSON.parse(item) : null
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return null
  }
}
