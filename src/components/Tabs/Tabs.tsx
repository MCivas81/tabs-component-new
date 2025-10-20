import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useLayoutEffect
} from 'react'
import './Tabs.scss'
import type {
  TabsContextType,
  TabsProps,
  TabsTriggerProps,
  TabsPanelProps
} from './Tabs.types'

// -------------------- Context --------------------
const TabsContext = createContext<TabsContextType | null>(null)

const useTabs = () => {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('Tabs components must be used within <Tabs>')
  return ctx
}

// -------------------- Root --------------------
interface TabsComponent extends React.FC<TabsProps> {
  List: typeof List
  Trigger: typeof Trigger
  Panel: typeof Panel
}

const Tabs: TabsComponent = ({
  defaultValue,
  onValueChange,
  children,
  variant = 'underline',
  ...rest
}) => {
  const [activeValue, setActiveValue] = useState<string | undefined>(
    defaultValue
  )
  const [focusedIndex, setFocusedIndex] = useState(0)
  const tabRefs = useRef<HTMLButtonElement[]>([])

  useLayoutEffect(() => {
    const tabs = tabRefs.current.filter(Boolean)
    if (!tabs.length) return

    const defaultTab = tabs.find(tab => tab.dataset.value === defaultValue)
    const firstEnabled = tabs.find(tab => !tab.disabled)

    if (firstEnabled) {
      if (!defaultTab || defaultTab.disabled) {
        setActiveValue(firstEnabled.dataset.value!)
      } else {
        setActiveValue(defaultTab.dataset.value!)
      }
    } else {
      setActiveValue(undefined)
    }
  }, [])

  const handleChange = (newValue: string) => {
    setActiveValue(newValue)
    onValueChange?.(newValue)
  }

  const focusTab = (idx: number) => {
    const total = tabRefs.current.length
    const newIndex = (idx + total) % total
    tabRefs.current[newIndex]?.focus()
    setFocusedIndex(newIndex)
  }

  const contextValue: TabsContextType = {
    activeValue,
    setActiveValue: handleChange,
    variant,
    tabRefs,
    focusTab,
    setFocusedIndex,
    focusedIndex
  }

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={`tabs tabs--${variant}`} {...rest}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

// -------------------- List --------------------
const List: React.FC<
  {
    children: React.ReactNode
    tabListLabel: string
  } & React.HTMLAttributes<HTMLDivElement>
> = ({ children, tabListLabel, ...rest }) => {
  const { variant } = useTabs()
  return (
    <div
      role='tablist'
      aria-label={tabListLabel}
      className={`tabs__list tabs__list--${variant}`}
      {...rest}
    >
      {children}
    </div>
  )
}

// -------------------- Trigger --------------------
const Trigger: React.FC<TabsTriggerProps> = ({
  value,
  label,
  badge,
  disabled,
  ...rest
}) => {
  const {
    activeValue,
    setActiveValue,
    variant,
    tabRefs,
    focusTab,
    setFocusedIndex
  } = useTabs()

  const isSelected = activeValue === value
  const indexRef = useRef<number>(-1)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const { key } = e
    const idx = indexRef.current
    const totalTabs = tabRefs.current.length

    const findEnabled = (start: number, step: number) => {
      let i = start
      for (let count = 0; count < totalTabs; count++) {
        i = (i + step + totalTabs) % totalTabs
        const tab = tabRefs.current[i]
        if (tab && !tab.disabled) return i
      }
      return idx
    }

    const keyActions: Record<string, () => void> = {
      ArrowRight: () => focusTab(findEnabled(idx, 1)),
      ArrowLeft: () => focusTab(findEnabled(idx, -1)),
      Home: () => focusTab(findEnabled(-1, 1)),
      End: () => focusTab(findEnabled(totalTabs, -1))
    }

    const action = keyActions[key]
    if (action) {
      e.preventDefault()
      action()
    }
  }

  return (
    <button
      ref={el => {
        if (el) {
          tabRefs.current.push(el)
          indexRef.current = tabRefs.current.length - 1
        }
      }}
      id={`tab-${value}`}
      role='tab'
      data-value={value}
      aria-selected={isSelected}
      aria-controls={`panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      className={`tab tab--${variant} ${isSelected ? 'selected' : ''}`}
      disabled={disabled}
      onClick={() => setActiveValue(value)}
      onFocus={() => setFocusedIndex(indexRef.current)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <span className='tab__label'>{label}</span>
      {badge && (
        <span className={`badge badge--${badge.variant || 'neutral'}`}>
          {badge.label}
        </span>
      )}
    </button>
  )
}

// -------------------- Panel --------------------
const Panel: React.FC<TabsPanelProps> = ({ value, children, ...rest }) => {
  const { activeValue } = useTabs()
  const isActive = activeValue === value

  return (
    <div
      id={`panel-${value}`}
      role='tabpanel'
      aria-labelledby={`tab-${value}`}
      aria-hidden={!isActive}
      hidden={!isActive}
      tabIndex={0}
      className='tab__panel'
      {...rest}
    >
      {isActive && children}
    </div>
  )
}

Tabs.List = List
Tabs.Trigger = Trigger
Tabs.Panel = Panel

export default Tabs
