import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getEvents } from '../../services/firebaseService';

export const fetchEvents = createAsyncThunk('events/fetchEvents', async () => {
  const data = await getEvents();
  return data;
});

const initialState = {
  events: [],
  selectedMonth: null,
  selectedType: 'all',
  status: 'idle',
  error: null,
};

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setMonth(state, action) {
      state.selectedMonth = action.payload;
    },
    setType(state, action) {
      state.selectedType = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.events = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setMonth, setType } = eventSlice.actions;
export default eventSlice.reducer;
