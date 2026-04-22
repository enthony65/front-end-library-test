export interface Author {
  id: string
  name: string
  email?: string
}

export interface AuthorCreateInput {
  name: string
  email?: string
}
