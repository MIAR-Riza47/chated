export interface Workspace {
  id: string
  name: string
  anchorId: string
  createdAt: number
  updatedAt: number
}

export interface LocalProfile {
  id: string
  displayName: string
  avatarUrl?: string
}
