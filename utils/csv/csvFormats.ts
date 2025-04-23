type ContactsCSVRowType = [string, string, string, string, string, string];
export type ContactsCSVDataType = ContactsCSVRowType[];

export const ContactsCSVHeaders: string[] = [
  'userEmail', 'firstName', 'lastName', 'message', 'phoneNumber', 'tags'
];

export const ContactsCSVFormat: ContactsCSVDataType = [
  ['john@example.com', 'John', 'Doe', 'your message', '123456789', 'tag-1; tag-2'],
  ['john@example.com', 'John', 'Doe', 'your message', '123456789', ''] // Ensure all rows have 6 elements
];
