import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isRegistered: false,
  login: null,
  email: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    registerUser: (state, action) => {
      const { login, email } = action.payload;
      state.isRegistered = true;
      state.login = login;
      state.email = email;
    },
    setAnonymous: (state) => {
      state.isRegistered = false;
      state.login = null;
      state.email = null;
    },
    clearUser: (state) => {
      state.isRegistered = false;
      state.login = null;
      state.email = null;
    },
  },
});

export const { registerUser, setAnonymous, clearUser } = userSlice.actions;
export default userSlice.reducer;
