import React from 'react'
import './SidebarSection.css'

interface SidebarSectionProps {
  title?: string
  children: React.ReactNode
  className?: string
}

const SidebarSection: React.FC<SidebarSectionProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`sidebar-section ${className}`}>
      {title && <h2 className='sidebar-section-title'>{title}</h2>}
      <div className='sidebar-section-content'>
        {children}
      </div>
    </div>
  )
}

export default SidebarSection
