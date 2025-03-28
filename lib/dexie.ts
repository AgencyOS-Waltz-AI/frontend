import Dexie, { Table } from 'dexie'

// Define an interface for your data
export interface Item {
  id?: number // Auto-incrementing primary key
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
}

// Create a Dexie database class with TypeScript
export class MyDatabase extends Dexie {
  myStore!: Table<Item>

  constructor() {
    super('GJS_DB')
    this.version(1).stores({
      myStore: '++id, name'
    })
  }
}

// Initialize the database instance
const db = new MyDatabase()

// Export functions for CRUD operations
// export const addItem = async (data: any): Promise<number> => {
//   return await db.myStore.add({ data });
// };

// Function to add or replace a record with the same ID
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const addItem = async (id: number, data: any): Promise<number> => {
  await db.myStore.delete(id) // Delete previous record with the same ID
  return await db.myStore.put({ id, data }) // Insert the new record
}

export const getAllItems = async (): Promise<Item[]> => {
  return await db.myStore.toArray()
}

export const getOneItem = async (id: number): Promise<Item | undefined> => {
  const data = db.myStore.get(id)
  console.log('stored in db ==========>', data)

  return await db.myStore.get(id)
}

export const deleteItem = async (id: number): Promise<void> => {
  await db.myStore.delete(id)
}

export default db
