interface ISlot {
  start: string
}

export interface ISlotsResponse {
  [date: string]: ISlot[]
}
