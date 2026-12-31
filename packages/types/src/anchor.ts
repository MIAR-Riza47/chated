export type AnchorKind = 'personal' | 'chated' | 'sovereign'

export type AnchorCapability =
  'pkm' | 'focus' | 'cloud-sync' | 'shared-knowledge' | 'ink-house' | 'collab'

export interface AnchorConfig {
  id: string
  kind: AnchorKind
  name: string
  capabilities: AnchorCapability[]
  endpoint?: string
}
