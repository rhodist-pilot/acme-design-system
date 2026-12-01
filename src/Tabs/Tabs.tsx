import { createContext, useContext, useId, useRef } from "react";
import clsx from "clsx";
import styles from "./Tabs.module.css";

interface TabsState {
  id: string;
  selected: string;
  select: (value: string) => void;
}

const TabsContext = createContext<TabsState | null>(null);

function useTabs(): TabsState {
  const state = useContext(TabsContext);
  if (state === null) throw new Error("A tab must be inside <Tabs>.");
  return state;
}

export interface TabsProps {
  /** The value of the selected tab. */
  value: string;
  /** Fires with a tab's value when it is selected. */
  onChange: (value: string) => void;
  /** A `TabList` and a `TabPanel` per tab. */
  children: React.ReactNode;
}

/** Tabs switch between views of related content without leaving the page. */
export function Tabs({ value, onChange, children }: TabsProps) {
  const id = useId();
  return (
    <TabsContext.Provider value={{ id, selected: value, select: onChange }}>
      <div className={styles.tabs}>{children}</div>
    </TabsContext.Provider>
  );
}

/** The row of tabs. Arrow keys move between them. */
export function TabList({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const tabs = Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="tab"]') ?? []);
    const current = tabs.indexOf(document.activeElement as HTMLElement);
    const step = event.key === "ArrowRight" ? 1 : -1;
    tabs[(current + step + tabs.length) % tabs.length]?.focus();
  }

  return (
    <div ref={ref} role="tablist" aria-label={label} className={styles.list} onKeyDown={onKeyDown}>
      {children}
    </div>
  );
}

/** One tab. Its value ties it to the `TabPanel` it shows. */
export function Tab({ value, children }: { value: string; children: React.ReactNode }) {
  const { id, selected, select } = useTabs();
  const isSelected = value === selected;
  return (
    <button
      type="button"
      role="tab"
      id={`${id}-tab-${value}`}
      aria-selected={isSelected}
      aria-controls={`${id}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      className={clsx(styles.tab, isSelected && styles.selected)}
      onClick={() => select(value)}
    >
      {children}
    </button>
  );
}

/** The content one tab shows. */
export function TabPanel({ value, children }: { value: string; children: React.ReactNode }) {
  const { id, selected } = useTabs();
  if (value !== selected) return null;
  return (
    <div
      role="tabpanel"
      id={`${id}-panel-${value}`}
      aria-labelledby={`${id}-tab-${value}`}
      className={styles.panel}
    >
      {children}
    </div>
  );
}
