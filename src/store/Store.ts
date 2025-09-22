import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "./reducers/Student"; // đường dẫn của bạn có thể khác

export const store = configureStore({
  reducer: {
    student: studentReducer,
  },
});

// export default
export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
