import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getNews } from '../../services/firebaseService';

export const fetchPosts = createAsyncThunk('blog/fetchPosts', async () => {
  const data = await getNews();
  return data;
});

const initialState = {
  posts: [],
  selectedPost: null,
  category: 'all',
  status: 'idle',
  error: null,
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setCategory(state, action) {
      state.category = action.payload;
    },
    selectPost(state, action) {
      state.selectedPost = action.payload;
    },
    clearPost(state) {
      state.selectedPost = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setCategory, selectPost, clearPost } = blogSlice.actions;
export default blogSlice.reducer;
