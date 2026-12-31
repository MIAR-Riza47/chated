export interface Folder {
  id: string
  workspaceId: string
  name: string
  parentId: string | null
  order: number
  createdAt: number
  updatedAt: number
}
