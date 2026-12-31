export type ThemeMode = 'light' | 'dark' | 'system'

export interface ChatedSettings {
  themeMode: ThemeMode
  activeWorkspaceId: string
  preferences: Record<string, unknown>
}

export interface AppAnnouncement {
  id: string
  version: string
  title: string
  markdown: string
  publishedAt: number
}
