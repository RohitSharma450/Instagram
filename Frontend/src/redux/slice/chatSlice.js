import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    onlineUser: [],
    selectedUser: null,
    chatMessages: [],
  },
  reducers: {
    setOnlineUser: (state, action) => {
      state.onlineUser = action.payload;
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    setChatMessages: (state, action) => {
      state.chatMessages = action.payload;
    },
  },
});

export const { setSelectedUser, setOnlineUser, setChatMessages } =
  chatSlice.actions;
export default chatSlice.reducer;
