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
      return 'ring-accent-300 dark:ring-transparent border-accent-200 dark:border-transparent bg-gradient-to-br from-accent-500 hover:from-accent-600 to-accent-800 hover:to-accent-900 transition-all'
    case 'success':
      return 'ring-orange-300 dark:ring-transparent border-orange-200 dark:border-transparent bg-gradient-to-br from-orange-500 to-accent-700'
    case 'warning':
      return 'ring-amber-300 dark:ring-transparent border-amber-200 dark:border-transparent bg-gradient-to-br bg-gradient-to-r from-yellow-400 to-amber-600'
    case 'info':
      return 'ring-fuchsia-300 dark:ring-transparent border-fuchsia-200 dark:border-transparent bg-gradient-to-br from-fuchsia-500 to-purple-700'
  }
}

export default Gem
