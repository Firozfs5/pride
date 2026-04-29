import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCourses } from '../../services/firebaseService';

export const fetchCourses = createAsyncThunk('courses/fetchCourses', async () => {
  const data = await getCourses();
  return data;
});

const initialState = {
  courses: [],
  filtered: [],
  activeFilter: 'all',
  searchQuery: '',
  selectedCourse: null,
  status: 'idle',
  error: null,
};

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setFilter(state, action) {
      state.activeFilter = action.payload;
      state.filtered = applyFilters(state.courses, action.payload, state.searchQuery);
    },
    setSearch(state, action) {
      state.searchQuery = action.payload;
      state.filtered = applyFilters(state.courses, state.activeFilter, action.payload);
    },
    selectCourse(state, action) {
      state.selectedCourse = action.payload;
    },
    clearSelected(state) {
      state.selectedCourse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.courses = action.payload;
        state.filtered = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

function applyFilters(courses, filter, query) {
  let result = courses;
  if (filter !== 'all') {
    result = result.filter((c) => c.category === filter);
  }
  if (query.trim()) {
    const q = query.toLowerCase();
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }
  return result;
}

export const { setFilter, setSearch, selectCourse, clearSelected } = courseSlice.actions;
export default courseSlice.reducer;
