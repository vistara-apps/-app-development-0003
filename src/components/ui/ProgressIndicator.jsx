import React from 'react'
import { clsx } from 'clsx'

const ProgressIndicator = ({ value = 0, max = 100, className, variant = 'linear' }) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  if (variant === 'linear') {
    return (
      <div className={clsx('w-full bg-primary-100 rounded-full h-2', className)}>
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    )
  }

  return null
}

export { ProgressIndicator }