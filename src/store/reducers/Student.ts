// store/reducers/Student.ts
// store/reducers/Student.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Student {
  id: string;
  name: string;
  age: number | string;
  gender: "Nam" | "Nữ";
  birthday: string;
  birthplace: string;
  address: string;
}

const initialState: Student[] = [
  {
    id: "SV001",
    name: "Nguyễn Văn A",
    age: 20,
    gender: "Nam",
    birthday: "2005-01-15",
    birthplace: "Hà Nội",
    address: "123 Nguyễn Trãi, Thanh Xuân, Hà Nội",
  },
  {
    id: "SV002",
    name: "Nguyễn Văn B",
    age: 21,
    gender: "Nữ",
    birthday: "2004-09-20",
    birthplace: "Hải Phòng",
    address: "45 Lạch Tray, Ngô Quyền, Hải Phòng",
  },
];

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    addStudent: (state, action: PayloadAction<Student>) => {
      state.push(action.payload);
    },
   deleteStudent: (state, action: PayloadAction<string>) => {
     console.log(state);
     console.log(action);
     
      return state.filter((sv) => sv.id !== action.payload);
    },

    searchStudent: (state, action: PayloadAction<string>) => {
  return state.filter(
    (sv) =>
      sv.id.toLowerCase().includes(action.payload.toLowerCase()) ||
      sv.name.toLowerCase().includes(action.payload.toLowerCase())
  );
},

  },
});

export const { addStudent , deleteStudent ,searchStudent  } = studentSlice.actions;
export default studentSlice.reducer;
