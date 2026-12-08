import { Draft } from './Draft'
import { Reveal } from './Reveal'

type Props = { text: string; name: string; role: string; unconfirmed?: boolean; className?: string }

/** Client quote. Unconfirmed quotes carry a visible draft tag until the client approves the wording. */
export function Quote({ text, name, role, unconfirmed = false, className }: Props) {
  return (
    <Reveal className={className}>
      <figure className="border-l border-fg pl-6 md:pl-10">
        <Draft show={unconfirmed}>Draft quote — awaiting approval</Draft>
        <blockquote className="display mt-5 max-w-4xl text-2xl leading-tight md:text-4xl">“{text}”</blockquote>
        <figcaption className="label mt-6 text-muted">
          {name} · {role}
        </figcaption>
      </figure>
    </Reveal>
  )
}
