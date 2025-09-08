import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  brahmans: [
    { id: 1, name: "Pandit Sharma", phone: "9999999999" },
  ],
};

const brahmanSlice = createSlice({
  name: "brahmans",
  initialState,
  reducers: {
    addBrahman: (state, action) => {
      state.brahmans.push(action.payload);
    },
    removeBrahman: (state, action) => {
      state.brahmans = state.brahmans.filter(b => b.id !== action.payload);
    },
  },
});

export const { addBrahman, removeBrahman } = brahmanSlice.actions;
export default brahmanSlice.reducer;
