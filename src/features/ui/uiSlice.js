import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  mobileMenuOpen: false,
  activeModal: null,
  toasts: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    openMenu(state) {
      state.mobileMenuOpen = true;
    },
    closeMenu(state) {
      state.mobileMenuOpen = false;
    },
    openModal(state, action) {
      state.activeModal = action.payload;
    },
    closeModal(state) {
      state.activeModal = null;
    },
    addToast(state, action) {
      state.toasts.push({
        id: Date.now(),
        ...action.payload,
      });
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  toggleTheme,
  openMenu,
  closeMenu,
  openModal,
  closeModal,
  addToast,
  removeToast,
} = uiSlice.actions;

export default uiSlice.reducer;
