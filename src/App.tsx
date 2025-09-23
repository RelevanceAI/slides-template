import './App.css'

import { Route, Switch } from 'wouter'
import type { ComponentType } from 'react'

// Statically import every page (no lazy loading)
const modules = import.meta.glob('./pages/*.tsx', { eager: true }) as Record<
  string,
  { default: ComponentType }
>

const fileToPath = (file: string): string | null => {
  const match = file.match(/\/([^/]+)\.tsx$/)
  if (!match) return null
  
  const name = match[1] // e.g. "about"
  return (
    '/' +
    name
  )
}

// Build routes from files
const routes = Object.entries(modules)
  .map(([file, mod]) => {
    const path = fileToPath(file)
    if (!path) return null
    return { path, Component: mod.default }
  })
  .filter((route): route is { path: string; Component: ComponentType } => route !== null)

export default function App() {
  return (
    <Switch>
      {routes.map(({ path, Component }) => (
        <Route key={path} path={path}>
          <Component />
        </Route>
      ))}
      <Route>404 Not Found</Route>
    </Switch>
  )
}
