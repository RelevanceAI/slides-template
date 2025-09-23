import './App.css'

import { Route, Switch } from 'wouter'
import type { ComponentType } from 'react'

// Statically import every page (no lazy loading)
const modules = import.meta.glob('./pages/*.tsx', { eager: true }) as Record<
  string,
  { default: ComponentType }
>

// filename => route path
// - Index.tsx => "/"
// - UserProfile.tsx => "/user-profile"
// - about_us.tsx => "/about-us"
// Optional: ignore files starting with "_" (private/partials)
const fileToPath = (file: string): string | null => {
  const match = file.match(/\/([^/]+)\.tsx$/)
  if (!match) return null
  
  const name = match[1] // e.g. "Index"
  if (name.startsWith('_')) return null
  if (name.toLowerCase() === 'index') return '/'
  return (
    '/' +
    name
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/_/g, '-')
      .toLowerCase()
  )
}

// Build routes from files
const routes = Object.entries(modules)
  .map(([file, mod]) => {
    const path = fileToPath(file)
    if (!path) return null
    if (!mod?.default) throw new Error(`Default export missing in ${file}`)
    return { path, Component: mod.default }
  })
  .filter((route): route is { path: string; Component: ComponentType } => route !== null)
  // optional: sort so "/" comes first, then alphabetically
  .sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)))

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
