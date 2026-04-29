import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentStep: 0,
  formData: {
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    course: '',
    qualification: '',
    percentage: '',
    board: '',
    yearOfPassing: '',
    fatherName: '',
    motherName: '',
    guardianPhone: '',
    category: '',
  },
  validationErrors: {},
  submitted: false,
};

const admissionsSlice = createSlice({
  name: 'admissions',
  initialState,
  reducers: {
    nextStep(state) {
      state.currentStep = Math.min(state.currentStep + 1, 3);
    },
    prevStep(state) {
      state.currentStep = Math.max(state.currentStep - 1, 0);
    },
    updateField(state, action) {
      const { field, value } = action.payload;
      state.formData[field] = value;
      if (state.validationErrors[field]) {
        delete state.validationErrors[field];
      }
    },
    setErrors(state, action) {
      state.validationErrors = action.payload;
    },
    resetForm() {
      return initialState;
    },
    submitSuccess(state) {
      state.submitted = true;
    },
  },
});

export const { nextStep, prevStep, updateField, setErrors, resetForm, submitSuccess } =
  admissionsSlice.actions;
export default admissionsSlice.reducer;
