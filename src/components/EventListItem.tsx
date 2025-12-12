import React from 'react'
import { formatDate } from '@fullcalendar/core'
import './EventListItem.css'

interface EventListItemProps {
  event: {
    id: string
    title: string
    start: Date | string
  }
  className?: string
}

const EventListItem: React.FC<EventListItemProps> = ({ event, className = '' }) => {
  return (
    <li className={`event-list-item ${className}`}>
      <span className='event-list-item-date'>
        {formatDate(event.start!, { year: 'numeric', month: 'short', day: 'numeric' })}
      </span>
      <span className='event-list-item-title'>{event.title}</span>
    </li>
  )
}

export default EventListItem
