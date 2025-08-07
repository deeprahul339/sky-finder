import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://sky-scrapper.p.rapidapi.com/api/v1",
  headers: {
    "Content-Type": "application/json",
  "x-rapidapi-key": import.meta.env.VITE_SKY_RAPIDAPI_KEY,
    "x-rapidapi-host": import.meta.env.VITE_SKY_RAPIDAPI_HOST,
  },
});

export default axiosInstance;
