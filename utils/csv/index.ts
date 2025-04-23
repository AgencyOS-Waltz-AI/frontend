


import { ContactsCSVDataType } from "./csvFormats"

// Receives CSV format like below and download it.
export const downloadContactsCSVFromat = (headers: string[], rows: ContactsCSVDataType, filename: string): void => {
    const csvContent =
    'data:text/csv;charset=utf-8,' +
    [headers, ...rows].map(row => row.join(',')).join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}