import type { ReactElement, ReactNode } from "react"
import { Icon, type IconName } from "./Icon"
import Text from './typography/Text'

export type GemColor = 'primary' | 'success' | 'warning' | 'info'

export type GemProps = {
  label: string
  icon: IconName
  color?: GemColor
}

export const Gem: React.FC<GemProps> = ({ label, icon, color = 'primary' }) => {
  let classes = ['w-32 h-32 rounded-lg border drop-shadow-md ring-1  flex flex-row items-center justify-center']

  classes.push(getGradient(color))

  return (
    <div className="flex flex-col gap-2 basis-32 shrink-0 grow-0">
    <div
      className={classes.join(' ')}
    >
      <Icon name={icon} size="xl" />
    </div>
    <Text color="muted">
      {label}
    </Text>
  </div>
  )
}

function getGradient(color: GemColor) {
  switch(color) {
    case 'primary':
      return 'text-slate-900 ring-accent-300 dark:ring-transparent border-accent-200 dark:border-transparent bg-gradient-to-br from-accent-300 hover:from-accent-400 to-amber-400 hover:to-amber-500 transition-all'
    case 'success':
      return 'text-white ring-lime-300 dark:ring-transparent border-lime-200 dark:border-transparent bg-gradient-to-br from-lime-600 to-green-700'
    case 'warning':
      return 'text-white ring-amber-300 dark:ring-transparent border-amber-200 dark:border-transparent bg-gradient-to-br from-amber-600 to-orange-700'
    case 'info':
      return 'text-white ring-blue-300 dark:ring-transparent border-blue-200 dark:border-transparent bg-gradient-to-br from-blue-600 to-indigo-700'
  }
}

export default Gem
