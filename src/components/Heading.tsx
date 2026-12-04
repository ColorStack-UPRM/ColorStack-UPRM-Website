import type { HTMLAttributes, ReactNode } from 'react'

type HeadingLevel = 1 | 2 | 3

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level: HeadingLevel
  variant?: 'default' | 'section' | 'subsection'
  children: ReactNode
}

const headingStyles: Record<HeadingLevel, string> = {
  1: 'text-3xl font-bold text-chapter-green sm:text-4xl',
  2: 'text-2xl font-bold text-chapter-dark sm:text-3xl',
  3: 'text-xl font-semibold text-chapter-dark sm:text-2xl',
}

const variantStyles = {
  section:
    'text-4xl leading-[0.95] font-extrabold tracking-tight uppercase text-chapter-dark sm:text-5xl lg:text-6xl',
  subsection:
    'text-2xl leading-none font-extrabold tracking-tight uppercase text-chapter-dark sm:text-3xl lg:text-4xl',
}

export default function Heading({
  level,
  variant = 'default',
  className = '',
  children,
  ...props
}: HeadingProps) {
  const Element = `h${level}` as const
  const styles =
    variant === 'default' ? headingStyles[level] : variantStyles[variant]

  return (
    <Element {...props} className={`${styles} ${className}`}>
      {children}
    </Element>
  )
}