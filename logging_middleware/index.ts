/// <reference types="node" />

const API_BASE = 'http://20.207.122.201/evaluation-service'

type Stack = 'backend' | 'frontend'
type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal'
type Pkg =
  | 'cache' | 'controller' | 'cron_job' | 'db' | 'domain'
  | 'handler' | 'repository' | 'route'
  | 'api' | 'component' | 'hook' | 'page' | 'state' | 'style'
  | 'auth' | 'config' | 'middleware' | 'utils'

export async function Log(stack: Stack, level: Level, pkg: Pkg, message: string) {
  const token = process.env['AUTH_TOKEN'] ?? process.env['NEXT_PUBLIC_AUTH_TOKEN']
  if (!token) return

  await fetch(`${API_BASE}/logs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ stack, level, package: pkg, message }),
  }).catch(() => {})
}
