export interface Book {
  id: string
  name: string
  author_id: string
  pages?: number
  coverDataUrl?: string
}

export interface BookCreateInput {
  name: string
  author_id: string
  pages?: number
  coverDataUrl?: string
}
