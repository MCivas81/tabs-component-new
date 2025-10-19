export interface TabsContextType {
  activeValue?: string
  setActiveValue: (val: string) => void
  variant: 'underline' | 'pill'
  tabRefs: React.RefObject<HTMLButtonElement[]>
  focusTab: (idx: number) => void
  setFocusedIndex: (idx: number) => void
  focusedIndex: number
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string
  onValueChange?: (val: string) => void
  variant?: 'underline' | 'pill'
  children: React.ReactNode
}

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  label: React.ReactNode
  badge?: {
    label: string
    variant?: 'neutral' | 'positive' | 'negative'
  }
  disabled?: boolean
}

export interface TabsPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
  children: React.ReactNode
}
