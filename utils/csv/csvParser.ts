// export function parseCSV(text: string): { headers: string[]; rows: string[][] } {
//     const lines = text.split("\n").filter((line) => line.trim())
//     if (lines.length === 0) return { headers: [], rows: [] }
  
//     const headers = lines[0].split(",").map((header) => header.trim().replace(/"/g, ""))
//     const rows = lines.slice(1, 6).map((line) => line.split(",").map((cell) => cell.trim().replace(/"/g, "")))
  
//     return { headers, rows }
//   }

export function parseCSV(text: string): { headers: string[]; rows: string[][] } {
  const lines = text.split("\n").filter((line) => line.trim())
  if (lines.length === 0) return { headers: [], rows: [] }

  const headers = lines[0].split(",").map((header) => header.trim().replace(/"/g, ""))
  const rows = lines.slice(1).map((line) => line.split(",").map((cell) => cell.trim().replace(/"/g, "")))

  return { headers, rows }
}