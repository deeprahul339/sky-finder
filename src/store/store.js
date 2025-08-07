import { configureStore } from "@reduxjs/toolkit";
 import airportReducer from "../store/slice/airportSlice"
 import flightReducer from '../store/slice/flightSlice'

export const store = configureStore({
  reducer: {
    airports: airportReducer,
    flights:flightReducer
  },
});
