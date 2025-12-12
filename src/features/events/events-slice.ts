import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { EventInput } from '@fullcalendar/core'

const API_URL = 'http://localhost:3001/api'

interface EventsState {
    eventsById: Record<string, EventInput>
    weekendsVisible: boolean
    loading: boolean
    error: string | null
}

const initialState: EventsState = {
    eventsById: {},
    weekendsVisible: true,
    loading: false,
    error: null
}

// Async Thunks
export const fetchEvents = createAsyncThunk('events/fetch', async () => {
    const response = await fetch(`${API_URL}/events`)
    return response.json()
})

export const addEvent = createAsyncThunk('events/add', async (event: EventInput) => {
    const response = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
    })
    return response.json()
})

export const modifyEvent = createAsyncThunk('events/modify', async (event: EventInput) => {
    const response = await fetch(`${API_URL}/events/${event.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
    })
    return response.json()
})

export const removeEvent = createAsyncThunk('events/remove', async (eventId: string) => {
    await fetch(`${API_URL}/events/${eventId}`, { method: 'DELETE' })
    return eventId
})

const eventsSlice = createSlice({
    name: 'events',
    initialState,
    reducers: {
        toggleWeekends(state) {
            state.weekendsVisible = !state.weekendsVisible
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchEvents.fulfilled, (state, action) => {
                state.eventsById = action.payload.reduce((acc: Record<string, EventInput>, event: EventInput) => {
                    if (event.id) acc[event.id] = event
                    return acc
                }, {})
                state.loading = false
            })
            .addCase(addEvent.fulfilled, (state, action) => {
                const event = action.payload
                if (event.id) state.eventsById[event.id] = event
            })
            .addCase(modifyEvent.fulfilled, (state, action) => {
                const event = action.payload
                if (event.id) state.eventsById[event.id] = event
            })
            .addCase(removeEvent.fulfilled, (state, action) => {
                delete state.eventsById[action.payload]
            })
    }
})

export const { toggleWeekends } = eventsSlice.actions
export default eventsSlice.reducer
