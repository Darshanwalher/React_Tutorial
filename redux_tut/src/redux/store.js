import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../redux/slices/counterSlices"
import themeReducer from "../redux/slices/themeSlices"

export const store = configureStore({
    reducer:{
        counter:counterReducer,
        theme:themeReducer
    }
})