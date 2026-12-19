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

export const fetchNoteQuizzes = createAsyncThunk(
  "quiz/fetchNoteQuizzes",
  async ({ noteId }, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`quizzes/note/${noteId}`);
      return data;
    } catch (error) {
      const errMsg = errorFun(error);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteQuizApi = createAsyncThunk(
  "quiz/deleteQuizApi",
  async ({ quizId }, { rejectWithValue }) => {
    try {
      const { data } = await api.delete(`quizzes/${quizId}`);
      return { quizId, ...data };
    } catch (error) {
      const errMsg = errorFun(error);
      return rejectWithValue(errMsg);
    }
  },
);

export const submitQuizResultApi = createAsyncThunk(
  "quiz/submitQuizResultApi",
  async ({ quizId, userAnswers }, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`quizzes/${quizId}/submit`, {
        userAnswers,
      });
      return data;
    } catch (error) {
      const errMsg = errorFun(error);
      return rejectWithValue(errMsg);
    }
  },
);

const initialState = {
  activeQuiz: null,
  quizzes: [],
  lastResult: null,
  loading: false,
  sending: false,
  submitting: false,
  error: null,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setActiveQuiz: (state, action) => {
      state.activeQuiz = action.payload;
    },
    clearActiveQuiz: (state) => {
      state.activeQuiz = null;
      state.lastResult = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Generate Quiz
      .addCase(generateQuiz.pending, (state) => {
        state.sending = true;
      })
      .addCase(generateQuiz.fulfilled, (state, action) => {
        state.sending = false;
        const newQuiz = action.payload?.quiz;
        if (newQuiz) {
          state.quizzes.unshift(newQuiz);
          state.activeQuiz = newQuiz;
        }
      })
      .addCase(generateQuiz.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload;
      })

      // Fetch Note Quizzes
      .addCase(fetchNoteQuizzes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNoteQuizzes.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = action.payload?.quizzes || [];
      })
      .addCase(fetchNoteQuizzes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Quiz
      .addCase(deleteQuizApi.fulfilled, (state, action) => {
        const deletedId = action.payload?.quizId;
        state.quizzes = state.quizzes.filter((q) => q._id !== deletedId);
        if (state.activeQuiz?._id === deletedId) {
          state.activeQuiz = null;
        }
      })

      // Submit Quiz Result
      .addCase(submitQuizResultApi.pending, (state) => {
        state.submitting = true;
      })
      .addCase(submitQuizResultApi.fulfilled, (state, action) => {
        state.submitting = false;
        state.lastResult = action.payload?.quizResult;

        // Update updated stats on quiz object in state
        const updatedQuiz = action.payload?.quiz;
        if (updatedQuiz) {
          const idx = state.quizzes.findIndex((q) => q._id === updatedQuiz._id);
          if (idx !== -1) {
            state.quizzes[idx] = updatedQuiz;
          }
          if (state.activeQuiz?._id === updatedQuiz._id) {
            state.activeQuiz = updatedQuiz;
          }
        }
      })
      .addCase(submitQuizResultApi.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      });
  },
});

export const { setActiveQuiz, clearActiveQuiz } = quizSlice.actions;
export default quizSlice.reducer;
