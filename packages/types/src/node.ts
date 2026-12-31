export type NodeKind = 'thought' | 'note'

export type TagScope = 'common' | 'custom'

export type SemverBump = 'patch' | 'minor' | 'major'

export type NodeCollectionView =
  'home' | 'inbox' | 'bookmarked' | 'archived' | 'deleted' | 'folder'

export interface NodeTag {
  id: string
  label: string
  scope: TagScope
}

export interface NodeAttachment {
  id: string
  kind: 'file' | 'media'
  name: string
  url: string
  mimeType: string
  sizeBytes?: number
}

export interface ThoughtBubble {
  id: string
  thoughtId: string
  heading?: string
  markdown: string
  attachments: NodeAttachment[]
  isLoved: boolean
  order: number
  createdAt: number
  updatedAt: number
}

export interface NoteVersion {
  id: string
  nodeId: string
  semver: string
  isDraft: boolean
  markdown: string
  contentHash: string
  createdAt: number
}

export interface BaseNode {
  id: string
  workspaceId: string
  folderId: string
  kind: NodeKind
  title: string
  description?: string
  slug: string
  tags: NodeTag[]
  isBookmarked: boolean
  isArchived: boolean
  archivedAt?: number
  isDeleted: boolean
  deletedAt?: number
  createdAt: number
  updatedAt: number
}

export interface ThoughtNode extends BaseNode {
  kind: 'thought'
}

export interface NoteNode extends BaseNode {
  kind: 'note'
  currentSemver: string
  markdown: string
  contentHash: string
}

export type ChatedNode = ThoughtNode | NoteNode
