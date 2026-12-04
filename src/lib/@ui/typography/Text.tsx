import type { PropsWithChildren } from "react";

export type TextGradient = "primary" | "success" | "info" | "warning"
export type TextColor = "light" | "dark" | "muted" | "inherit"
export type TextSize = 'xs' | 'sm' | 'md' | 'lg'

export type TextProps = {
    as?: 'p' | 'span'
    size?: TextSize
    gradient?: TextGradient
    color?: TextColor
    className?: string
} & PropsWithChildren

export const Text: React.FC<TextProps> = ({as = 'p', size, gradient, color = 'dark', children, ...props}) => {
    const El = as as any
    let classes = ['max-w-[40rem] align-top items-center']

    if (size) classes.push(getSize(size))
    if (gradient) classes.push(getGradient(gradient))
    else classes.push(getColor(color))

    return (
        <El className={classes.join(" ")} {...props}>
            {children}
        </El>        
    )
}

function getSize(size: TextSize) {
  switch (size) {
    case 'xs':
      return 'text-xs'
    case 'sm':
      return 'text-sm'
    case 'md':
      return 'text-md'
    case 'lg':
      return 'text-lg'
  }
}

function getGradient(gradient: TextGradient) {
    switch (gradient) {
        case 'primary':
            return 'text-transparent dark:text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-emerald-700 dark:from-accent-400 dark:to-emerald-500'
        case 'success':
            return 'text-transparent dark:text-transparent bg-clip-text bg-gradient-to-r from-lime-600 to-accent-700 dark:from-lime-300 dark:to-accent-500'
        case 'warning':
          return 'text-transparent dark:text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-700 dark:from-yellow-400 dark:to-amber-500'
        case 'info':
            return 'text-transparent dark:text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-700 dark:from-teal-300 dark:to-cyan-400'
    }
}

function getColor(color: TextColor) {
    switch(color) {
        case 'light':
            return 'text-slate-50 dark:text-slate-900'
        case 'dark':
            return 'text-slate-900 dark:text-slate-50'
        case 'muted':
          return 'text-slate-600 dark:text-slate-400'
        case 'inherit':
          return ''
    }
}

export default Text