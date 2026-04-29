import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import courseReducer from '../features/courses/courseSlice';
import eventReducer from '../features/events/eventSlice';
import admissionsReducer from '../features/admissions/admissionsSlice';
import blogReducer from '../features/blog/blogSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    courses: courseReducer,
    events: eventReducer,
    admissions: admissionsReducer,
    blog: blogReducer,
  },
});
