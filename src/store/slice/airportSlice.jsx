import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";
const data = {
  status: true,
  timestamp: 1754457673705,
  data: [
    {
      skyId: "BOS",
      entityId: "95673679",
      presentation: {
        title: "Boston Logan International",
        suggestionTitle: "Boston Logan International (BOS)",
        subtitle: "United States",
      },
      navigation: {
        entityId: "95673679",
        entityType: "AIRPORT",
        localizedName: "Boston Logan International",
        relevantFlightParams: {
          skyId: "BOS",
          entityId: "95673679",
          flightPlaceType: "AIRPORT",
          localizedName: "Boston Logan International",
        },
        relevantHotelParams: {
          entityId: "27539525",
          entityType: "CITY",
          localizedName: "Boston",
        },
      },
    },
    {
      skyId: "BOG",
      entityId: "95673344",
      presentation: {
        title: "Bogota",
        suggestionTitle: "Bogota (BOG)",
        subtitle: "Colombia",
      },
      navigation: {
        entityId: "95673344",
        entityType: "AIRPORT",
        localizedName: "Bogota",
        relevantFlightParams: {
          skyId: "BOG",
          entityId: "95673344",
          flightPlaceType: "AIRPORT",
          localizedName: "Bogota",
        },
        relevantHotelParams: {
          entityId: "27539515",
          entityType: "CITY",
          localizedName: "Bogota",
        },
      },
    },
    {
      skyId: "BOD",
      entityId: "95673976",
      presentation: {
        title: "Bordeaux",
        suggestionTitle: "Bordeaux (BOD)",
        subtitle: "France",
      },
      navigation: {
        entityId: "95673976",
        entityType: "AIRPORT",
        localizedName: "Bordeaux",
        relevantFlightParams: {
          skyId: "BOD",
          entityId: "95673976",
          flightPlaceType: "AIRPORT",
          localizedName: "Bordeaux",
        },
        relevantHotelParams: {
          entityId: "27539513",
          entityType: "CITY",
          localizedName: "Bordeaux",
        },
      },
    },
    {
      skyId: "BOJ",
      entityId: "95673896",
      presentation: {
        title: "Bourgas",
        suggestionTitle: "Bourgas (BOJ)",
        subtitle: "Bulgaria",
      },
      navigation: {
        entityId: "95673896",
        entityType: "AIRPORT",
        localizedName: "Bourgas",
        relevantFlightParams: {
          skyId: "BOJ",
          entityId: "95673896",
          flightPlaceType: "AIRPORT",
          localizedName: "Bourgas",
        },
        relevantHotelParams: {
          entityId: "27539518",
          entityType: "CITY",
          localizedName: "Burgas",
        },
      },
    },
    {
      skyId: "BOB",
      entityId: "128667315",
      presentation: {
        title: "Bora Bora",
        suggestionTitle: "Bora Bora (BOB)",
        subtitle: "French Polynesia",
      },
      navigation: {
        entityId: "128667315",
        entityType: "AIRPORT",
        localizedName: "Bora Bora",
        relevantFlightParams: {
          skyId: "BOB",
          entityId: "128667315",
          flightPlaceType: "AIRPORT",
          localizedName: "Bora Bora",
        },
        relevantHotelParams: {
          entityId: "222576407",
          entityType: "CITY",
          localizedName: "Bora Bora",
        },
      },
    },
    {
      skyId: "BOI",
      entityId: "95674129",
      presentation: {
        title: "Boise",
        suggestionTitle: "Boise (BOI)",
        subtitle: "United States",
      },
      navigation: {
        entityId: "95674129",
        entityType: "AIRPORT",
        localizedName: "Boise",
        relevantFlightParams: {
          skyId: "BOI",
          entityId: "95674129",
          flightPlaceType: "AIRPORT",
          localizedName: "Boise",
        },
        relevantHotelParams: {
          entityId: "27539517",
          entityType: "CITY",
          localizedName: "Boise",
        },
      },
    },
    {
      skyId: "BOO",
      entityId: "128668458",
      presentation: {
        title: "Bodo",
        suggestionTitle: "Bodo (BOO)",
        subtitle: "Norway",
      },
      navigation: {
        entityId: "128668458",
        entityType: "AIRPORT",
        localizedName: "Bodo",
        relevantFlightParams: {
          skyId: "BOO",
          entityId: "128668458",
          flightPlaceType: "AIRPORT",
          localizedName: "Bodo",
        },
        relevantHotelParams: {
          entityId: "27539522",
          entityType: "CITY",
          localizedName: "Bodo",
        },
      },
    },
    {
      skyId: "BOH",
      entityId: "95673796",
      presentation: {
        title: "Bournemouth",
        suggestionTitle: "Bournemouth (BOH)",
        subtitle: "United Kingdom",
      },
      navigation: {
        entityId: "95673796",
        entityType: "AIRPORT",
        localizedName: "Bournemouth",
        relevantFlightParams: {
          skyId: "BOH",
          entityId: "95673796",
          flightPlaceType: "AIRPORT",
          localizedName: "Bournemouth",
        },
        relevantHotelParams: {
          entityId: "27539516",
          entityType: "CITY",
          localizedName: "Bournemouth",
        },
      },
    },
  ],
};
// Thunk for searching airports
export const searchAirport = createAsyncThunk(
  "airports/searchAirport",
  async (query, { rejectWithValue }) => {
    try {
      //api giving error because limit exceeded for thid month that is why i have used dummy data

      // const response = await axiosInstance.get(
      //   `/flights/searchAirport?query=${query}`
      // );

      //  return response.data;
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Search failed");
    }
  }
);

const airportSlice = createSlice({
  name: "airports",
  initialState: {
    data: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearAirports: (state) => {
      state.data = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchAirport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchAirport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(searchAirport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAirports } = airportSlice.actions;
export default airportSlice.reducer;
