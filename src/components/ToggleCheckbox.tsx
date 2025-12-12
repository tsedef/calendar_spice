import React from 'react'
import './ToggleCheckbox.css'

interface ToggleCheckboxProps {
  label: string
  checked: boolean
  onChange: () => void
  className?: string
}

const ToggleCheckbox: React.FC<ToggleCheckboxProps> = ({ 
  label, 
  checked, 
  onChange, 
  className = '' 
}) => {
  return (
    <label className={`toggle-checkbox ${className}`}>
      <input
        type='checkbox'
        checked={checked}
        onChange={onChange}
        className='toggle-checkbox-input'
      />
      <span className='toggle-checkbox-label'>{label}</span>
    </label>
  )
}

export default ToggleCheckbox
