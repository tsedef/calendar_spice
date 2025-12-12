/**
 * Central type definitions for the Calendar Spice application
 */

import { EventInput } from '@fullcalendar/core'
import { DatesSetArg, DateSelectArg, EventClickArg, EventAddArg, EventChangeArg, EventRemoveArg } from '@fullcalendar/core'

// ============================================================================
// Calendar Event Types
// ============================================================================

/**
 * Extended event type with all properties we use in the app
 */
export interface CalendarEvent extends EventInput {
    id: string
    title: string
    start: string
    end?: string
    allDay?: boolean
    backgroundColor?: string
    borderColor?: string
}

/**
 * Event object as it comes from the backend API
 */
export interface ApiEvent {
    id: string
    title: string
    start: string
    end?: string
    allDay?: boolean
    backgroundColor?: string
    borderColor?: string
}

// ============================================================================
// FullCalendar Callback Types
// ============================================================================

/**
 * Re-export FullCalendar types for convenience
 */
export type {
    DatesSetArg,
    DateSelectArg,
    EventClickArg,
    EventAddArg,
    EventChangeArg,
    EventRemoveArg
}

// ============================================================================
// Redux State Types
// ============================================================================

/**
 * Events state shape
 */
export interface EventsState {
    eventsById: Record<string, CalendarEvent>
    weekendsVisible: boolean
    loading: boolean
    error: string | null
}

/**
 * User profile state shape
 */
export interface UserProfile {
    name: string
    email: string
    avatar?: string
}

// ============================================================================
// Redux Action Creator Types
// ============================================================================

/**
 * Action creator function type for async operations
 */
export type AsyncActionCreator<TArgs, TReturn = void> = (
    args: TArgs
) => (dispatch: any) => Promise<TReturn>

/**
 * Action creators interface
 */
export interface EventActionCreators {
    toggleWeekends: () => (dispatch: any) => void
    createEvent: (event: EventInput) => (dispatch: any) => Promise<void>
    updateEvent: (event: EventInput) => (dispatch: any) => Promise<void>
    deleteEvent: (eventId: string) => (dispatch: any) => Promise<void>
    requestEvents: (startStr: string, endStr: string) => (dispatch: any) => Promise<void>
}

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Generic hash/dictionary type
 */
export type Hash<T> = Record<string, T>

/**
 * Helper to extract values from a hash
 */
export function getHashValues<T>(hash: Hash<T>): T[] {
    return Object.values(hash)
}
