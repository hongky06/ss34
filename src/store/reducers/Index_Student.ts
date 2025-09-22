import { combineReducers } from "redux"
import Student from "./Student"

const rootReducer = combineReducers ({
    student : Student 
})

export default rootReducer