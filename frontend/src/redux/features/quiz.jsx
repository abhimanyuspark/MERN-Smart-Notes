import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../axios";
import { errorFun } from "../../utils/errFun";

export const generateQuiz = createAsyncThunk(
  "quiz/generateQuiz",
  async ({ noteId }, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`quizzes/generate`, { noteId });
      return data;
    } catch (error) {
      const errMsg = errorFun(error);
      return rejectWithValue(errMsg);
    }
  },
);

const initialState = {
  quiz: null,
  quizzes: [],
  loading: false,
  sending: false,
  error: null,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(generateQuiz.pending, (state) => {
        state.sending = true;
      })
      .addCase(generateQuiz.fulfilled, (state, action) => {
        state.sending = false;
        state.quizzes.push(action.payload?.quiz);
      })
      .addCase(generateQuiz.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload;
      });
  },
});

export default quizSlice.reducer;
