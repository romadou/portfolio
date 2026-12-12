import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

type BaseProps = {
  variant: 'solid' | 'outline'
  children: ReactNode
  className?: string
}

type LinkButtonProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string
  }

type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined
  }

export type ButtonProps = LinkButtonProps | NativeButtonProps

function getButtonClassName(variant: BaseProps['variant'], className?: string) {
  return cn(
    'glow-effect inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-mono text-sm leading-[1.4] font-medium no-underline transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose',
    variant === 'solid'
      ? 'bg-rose px-7 py-3 text-on-rose shadow-[0_8px_24px_rgba(255,178,188,0.2)] hover:-translate-y-0.5 hover:bg-rose-light'
      : 'border border-rose/45 bg-rose/5 px-4 py-1.5 text-rose hover:border-rose/70 hover:bg-rose/15 max-md:px-3 max-md:py-1.5 max-md:text-[11px]',
    className,
  )
}

export default function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, children, className, ...anchorProps } = props
    return (
      <a className={getButtonClassName(variant, className)} {...anchorProps}>
        {children}
      </a>
    )
  }

  const { variant, children, className, type = 'button', ...buttonProps } = props
  return (
    <button className={getButtonClassName(variant, className)} type={type} {...buttonProps}>
      {children}
    </button>
  )
}
