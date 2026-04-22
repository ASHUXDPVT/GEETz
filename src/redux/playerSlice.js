import { createSlice } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("theme");

const initialState = {
  currentSong: null,
  isPlaying: false,
  darkMode: savedTheme ? savedTheme === "dark" : true,
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    setSong: (state, action) => {
      state.currentSong = action.payload;
      state.isPlaying = true;
    },

    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },

    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem(
        "theme",
        state.darkMode ? "dark" : "light"
      );
    },
  },
});

export const {
  setSong,
  togglePlay,
  toggleTheme,
} = playerSlice.actions;

export default playerSlice.reducer;