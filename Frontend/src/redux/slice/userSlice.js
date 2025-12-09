import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    value: null,
    suggested: [],
    userProfile: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.value = action.payload;
    },
    setSuggestedUser: (state, action) => {
      state.suggested = action.payload;
    },
    setUserProfile: (state, action) => {
      state.userProfile = action.payload;
    },
  },
});

export const { setUser, setSuggestedUser, setUserProfile } = userSlice.actions;
export default userSlice.reducer;
