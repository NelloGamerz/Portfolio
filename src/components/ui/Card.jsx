import { memo } from 'react'

function Card({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component className={`glass-panel rounded-3xl p-6 ${className}`} {...props}>
      {children}
    </Component>
  )
}

export default memo(Card)
