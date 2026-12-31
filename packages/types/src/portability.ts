import type { Folder } from './folder'
import type { ChatedNode, NoteVersion, ThoughtBubble } from './node'

export interface ChatedExportManifest {
  formatVersion: 1
  exportedAt: number
  workspaceName: string
  folders: Folder[]
  nodes: ChatedNode[]
  bubbles: ThoughtBubble[]
  versions: NoteVersion[]
}

export interface MarkdownFilePayload {
  filename: string
  folderPath: string
  content: string
}
