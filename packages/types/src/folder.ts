export type FolderColor = 'neutral' | 'red' | 'yellow' | 'green' | 'blue'

export interface Folder {
  id: string
  workspaceId: string
  name: string
  parentId: string | null
  color?: FolderColor
  icon?: string
  order: number
  createdAt: number
  updatedAt: number
}
