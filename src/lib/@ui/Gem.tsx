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
  let classes = ['text-white w-32 h-32 rounded-lg border drop-shadow-md ring-1  flex flex-row items-center justify-center']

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
      return 'ring-accent-300 dark:ring-transparent border-accent-200 dark:border-transparent bg-gradient-to-br from-accent-400 hover:from-accent-500 to-accent-600 hover:to-accent-700 transition-all'
    case 'success':
      return 'ring-accent-300 dark:ring-transparent border-accent-200 dark:border-transparent bg-gradient-to-br from-accent-500 to-accent-700 dark:from-accent-400 dark:to-accent-600'
    case 'warning':
      return 'ring-accent-200 dark:ring-transparent border-accent-100 dark:border-transparent bg-gradient-to-br from-accent-300 to-accent-600'
    case 'info':
      return 'ring-accent-400 dark:ring-transparent border-accent-300 dark:border-transparent bg-gradient-to-br from-accent-600 to-accent-800 dark:from-accent-400 dark:to-accent-600'
  }
}

export default Gem
