import React from 'react'
import { connect } from 'react-redux'
import { createSelector } from 'reselect'
import { formatDate, DateSelectArg, EventClickArg, EventContentArg, EventApi } from '@fullcalendar/core'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import actionCreators from './actions'
import { getHashValues } from './utils'
import SidebarSection from './SidebarSection'
import EventListItem from './EventListItem'
import ToggleCheckbox from './ToggleCheckbox'
import './CalendarSidebar.css'

interface Props {
  weekendsVisible: boolean
  events: any[]
  toggleWeekends: () => void
  createEvent: (event: any) => Promise<void>
  updateEvent: (event: any) => Promise<void>
  deleteEvent: (eventId: string) => Promise<void>
  requestEvents: (startStr: string, endStr: string) => Promise<void>
}

class CalendarSidebar extends React.Component<Props> {

  render() {
    return (
      <div className='calendar-container'>
        {this.renderSidebar()}
        <div className='calendar-main'>
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            initialView='dayGridMonth'
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={this.props.weekendsVisible}
            datesSet={this.handleDates}
            select={this.handleDateSelect}
            events={this.props.events}
            eventContent={renderEventContent} // custom render function
            eventClick={this.handleEventClick}
            eventAdd={this.handleEventAdd}
            eventChange={this.handleEventChange} // called for drag-n-drop/resize
            eventRemove={this.handleEventRemove}
          />
        </div>
      </div>
    )
  }

  renderSidebar() {
    return (
      <div className='calendar-sidebar'>
        <SidebarSection title="Instructions">
          <ul className='instructions-list'>
            <li>Select dates and you will be prompted to create a new event</li>
            <li>Drag, drop, and resize events</li>
            <li>Click an event to delete it</li>
          </ul>
        </SidebarSection>
        <SidebarSection>
          <ToggleCheckbox 
            label="toggle weekends"
            checked={this.props.weekendsVisible}
            onChange={this.props.toggleWeekends}
          />
        </SidebarSection>
        <SidebarSection title={`All Events (${this.props.events.length})`}>
          <ul className='event-list'>
            {this.props.events.map(event => (
              <EventListItem key={event.id} event={event} />
            ))}
          </ul>
        </SidebarSection>
      </div>
    )
  }

  handleDateSelect = (selectInfo: DateSelectArg) => {
    let calendarApi = selectInfo.view.calendar
    
    // Simple interaction for now
    let input = prompt('Enter event title, or type "available" to mark availability')
    
    if (!input) {
        calendarApi.unselect()
        return
    }

    let title = input
    let color = undefined

    if (input.toLowerCase() === 'available') {
        title = 'Available'
        color = '#52B788' // Ember verdant green for availability
    }

    calendarApi.unselect() // clear date selection

    if (title) {
      calendarApi.addEvent({ // will render immediately. will call handleEventAdd
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
        backgroundColor: color,
        borderColor: color
      }, true) // temporary=true, will get overwritten when reducer gives new events
    }
  }

  handleEventClick = (clickInfo: EventClickArg) => {
    if (confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'`)) {
      clickInfo.event.remove() // will render immediately. will call handleEventRemove
    }
  }

  handleDates = (rangeInfo: any) => {
    this.props.requestEvents(rangeInfo.startStr, rangeInfo.endStr)
      .catch(reportNetworkError)
  }

  handleEventAdd = (addInfo: any) => {
    this.props.createEvent(addInfo.event.toPlainObject())
      .catch(() => {
        reportNetworkError()
        addInfo.revert()
      })
  }

  handleEventChange = (changeInfo: any) => {
    this.props.updateEvent(changeInfo.event.toPlainObject())
      .catch(() => {
        reportNetworkError()
        changeInfo.revert()
      })
  }

  handleEventRemove = (removeInfo: any) => {
    this.props.deleteEvent(removeInfo.event.id)
      .catch(() => {
        reportNetworkError()
        removeInfo.revert()
      })
  }
}

function renderEventContent(eventInfo: EventContentArg) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  )
}


function reportNetworkError() {
  alert('This action could not be completed')
}

function mapStateToProps() {
  const getEventArray = createSelector(
    (state: any) => state.events.eventsById,
    getHashValues
  )

  return (state: any) => {
    return {
      events: getEventArray(state),
      weekendsVisible: state.events.weekendsVisible
    }
  }
}

export default connect(mapStateToProps, actionCreators)(CalendarSidebar) as any