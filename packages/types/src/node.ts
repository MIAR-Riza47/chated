export type NodeKind = 'thought' | 'note'

export type TagScope = 'common' | 'custom'

export type SemverBump = 'initial' | 'patch' | 'minor' | 'major'

export type NodeCollectionView =
  'home' | 'inbox' | 'bookmarked' | 'archived' | 'deleted' | 'folder'

export type SemanticAccentColor = 'red' | 'yellow' | 'green' | 'blue'

export type NoticeBlockKind =
  | 'note'
  | 'tip'
  | 'warning'
  | 'danger'
  | 'question'
  | 'success'
  | 'caution'
  | 'important'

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

export interface FileSnippetDraft {
  filename: string
  extension: 'txt' | 'md'
  content: string
  sizeBytes: number
  wordCount: number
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
  bumpType: SemverBump
  isDraft: boolean
  markdown: string
  contentHash: string
  createdAt: number
}
