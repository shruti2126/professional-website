import { ReactNode } from 'react'
import { clsx } from 'clsx'

type Props = {
  id?: string
  title: string
  className?: string
  children: ReactNode
}

export default function Section({ id, title, className, children }: Props) {
  return (
    <section id={id} className={clsx('py-12 md:py-16', className)}>
      <div className="mx-auto w-full max-w-4xl px-4">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">{title}</h2>
        {children}
      </div>
    </section>
  )
}

