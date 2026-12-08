import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'

type Props = { to: string; className?: string; children: ReactNode; onClick?: () => void; 'aria-label'?: string }

/**
 * Router link for paths that come from content files (plain strings, so not checked against the
 * route tree). Accepts "/path#hash". Typed literal routes should use <Link> directly.
 */
export function PathLink({ to, ...rest }: Props) {
  const [path, hash] = to.split('#')
  return <Link to={path as '/'} hash={hash} {...rest} />
}
