import type { NodeKind } from './node'

export interface NodeSearchQuery {
  text?: string
  workspaceId: string
  folderId?: string
  kind?: NodeKind
  tagIds?: string[]
  bookmarkedOnly?: boolean
  includeArchived?: boolean
  dateFrom?: number
  dateTo?: number
}

export interface NodeSearchHit {
  kind: 'node' | 'bubble'
  nodeId: string
  nodeKind: NodeKind
  folderId: string
  title: string
  slug: string
  bubbleId?: string
  snippet: string
  matchedAt: number
  score: number
}
