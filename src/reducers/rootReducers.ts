// rootReducer.js
import { combineReducers } from 'redux';
import userProfileReducer from '../features/userProfile/userProfileSlice/userProfileSlice';
import eventsReducer from '../features/events/events-slice';

const rootReducer = combineReducers({
    userProfile: userProfileReducer,
    events: eventsReducer
});

export default rootReducer;