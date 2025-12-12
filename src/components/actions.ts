import { toggleWeekends, fetchEvents, addEvent, modifyEvent, removeEvent } from '../features/events/events-slice'
import { AppDispatch } from '../store/configureStore'

// Map async thunks to action creators that return promises
export default {
    toggleWeekends: () => (dispatch: AppDispatch) => {
        dispatch(toggleWeekends())
    },
    createEvent: (event: any) => async (dispatch: AppDispatch) => {
        await dispatch(addEvent(event))
    },
    updateEvent: (event: any) => async (dispatch: AppDispatch) => {
        await dispatch(modifyEvent(event))
    },
    deleteEvent: (eventId: string) => async (dispatch: AppDispatch) => {
        await dispatch(removeEvent(eventId))
    },
    requestEvents: (startStr: string, endStr: string) => async (dispatch: AppDispatch) => {
        await dispatch(fetchEvents())
    }
}
