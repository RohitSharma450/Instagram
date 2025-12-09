import { createSlice } from "@reduxjs/toolkit";

const rtnSlice = createSlice({
  name: "RealTimeNotification",
  initialState: {
    notification: [],
  },
  reducers: {
    setNotification: (state, action) => {
      const newNotification = action.payload;
      if (newNotification.type === "Like") {
        state.notification.push(newNotification);
      } else if (newNotification.type === "Dislike") {
        state.notification = state.notification.filter(
          (item) => item.userId !== newNotification.userId
        );
      }
    },
  },
});

export const { setNotification } = rtnSlice.actions;
export default rtnSlice.reducer;
