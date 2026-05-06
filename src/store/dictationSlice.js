import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  results: {},
};

const dictationSlice = createSlice({
  name: 'dictation',
  initialState,
  reducers: {
    saveAnswer: (state, action) => {
      const { dictationId, questionId, userAnswer, isCorrect } = action.payload;
      
      if (!state.results[dictationId]) {
        state.results[dictationId] = {};
      }
      
      state.results[dictationId][questionId] = {
        userAnswer,
        isCorrect,
      };
    },
    clearResults: (state, action) => {
      const { dictationId } = action.payload;
      if (dictationId) {
        delete state.results[dictationId];
      } else {
        state.results = {};
      }
    },
    clearDictationResults: (state, action) => {
      const { dictationId } = action.payload;
      if (state.results[dictationId]) {
        state.results[dictationId] = {};
      }
    },
  },
});

export const { saveAnswer, clearResults, clearDictationResults } = dictationSlice.actions;
export default dictationSlice.reducer;
