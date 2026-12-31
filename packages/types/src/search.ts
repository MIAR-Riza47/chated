import type { NodeKind, NodeTag } from './node'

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

export type NoteLineBlockKind =
  'h1' | 'h2' | 'h3' | 'paragraph' | 'quote' | 'code' | 'list'

export interface NoteLineSearchHit {
  lineNumber: number
  blockKind: NoteLineBlockKind
  snippet: string
}

export type Meridiem = 'AM' | 'PM'

export interface ClockTimeInput {
  hour: number // 1 - 12
  minute: number // 0 - 59
  meridiem: Meridiem
}

export type ThoughtTimeFilter =
  | { mode: 'range'; from: ClockTimeInput; to: ClockTimeInput }
  | { mode: 'exact'; at: ClockTimeInput }

export type DateGranularity = 'day' | 'week' | 'month' | 'year'

export type MonthWeekIndex = 1 | 2 | 3 | 4 | 5

export interface ThoughtDateFilter {
  granularity: DateGranularity
  year: number
  month?: number
  week?: MonthWeekIndex
  day?: number
}

export interface ThoughtBubbleSearchQuery {
  thoughtId: string
  text?: string
  timeFilter?: ThoughtTimeFilter
  dateFilter?: ThoughtDateFilter
}

export interface VersionTimelineSummary {
  versions: import('./node').NoteVersion[]
  majorCount: number
  minorCount: number
  patchCount: number
}

export interface TagWithCount extends NodeTag {
  count: number
}

export interface TagModalSummary {
  tags: TagWithCount[]
  customCount: number
  commonCount: number
}
