import { useState, useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  TextField,
  Button,
  InputAdornment,
  MenuItem,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Divider,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import LocationInput from "./LocationInput";
import { searchAirport } from "../store/slice/airportSlice";

import useDebounce from "../hooks/useDebounce";

const SearchBox = ({ onSearch }) => {
  const [searchParams, setSearchParams] = useState({
    tripType: "Round trip",
    adults: 1,
    cabinClass: "economy",
    from: "",
    to: "",
    date: "",
    returnDate: "",
  });
  const { data } = useSelector((state) => state.airports);
  const dispatch = useDispatch();

  const debouncedFrom = useDebounce(searchParams.from, 500);
  const debouncedTo = useDebounce(searchParams.to, 500);

  const updateSearchParam = (key, value) => {
    setSearchParams((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  useEffect(() => {
    if (debouncedFrom.length >= 1) {
      dispatch(searchAirport(debouncedFrom));
    }
  }, [debouncedFrom]);
  useEffect(() => {
    if (debouncedTo.length >= 1) {
      dispatch(searchAirport(debouncedTo));
    }
  }, [debouncedTo]);

  const airportOptions = data?.data?.map((item) => ({
    label: item.presentation.suggestionTitle,
    skyId: item.skyId,
    entityId: item.navigation.entityId,
  }));

  const getSkyParams = (params) => {
    const fromData = airportOptions?.find(
      (airport) => airport.label === params.from
    );
    const toData = airportOptions?.find(
      (airport) => airport.label === params.to
    );

    return {
      originSkyId: fromData?.skyId || "",
      originEntityId: fromData?.entityId || "",
      destinationSkyId: toData?.skyId || "",
      destinationEntityId: toData?.entityId || "",
    };
  };

  const handleSearch = () => {
    const { from, to, date, returnDate, adults, cabinClass } = searchParams;
    const {
      originSkyId,
      originEntityId,
      destinationSkyId,
      destinationEntityId,
    } = getSkyParams(searchParams);

    if (!from || !to || !date) {
      alert("Please fill out From, To, and Departure Date fields");
      return;
    }

    const payload = {
      originSkyId,
      originEntityId,
      destinationSkyId,
      destinationEntityId,
      date,
      adults,
      cabinClass,
    };

    if (returnDate) {
      payload.returnDate = returnDate;
    }

    onSearch(payload); // ✅ Use the prop here
  };

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        boxShadow: 3,
        p: 3,
        borderRadius: "16px",
        maxWidth: "1000px",
        mx: "auto",
        mt: 4,
      }}
    >
      {/* Top Selects */}
      <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="trip-type-label">Trip</InputLabel>
          <Select
            labelId="trip-type-label"
            value={searchParams.tripType}
            label="Trip Type"
            onChange={(e) => updateSearchParam("tripType", e.target.value)}
          >
            <MenuItem value="Round trip">Round trip</MenuItem>
            <MenuItem value="One way">One way</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel id="adults-label">Adults</InputLabel>
          <Select
            labelId="adults-label"
            value={searchParams.adults}
            label="Passengers"
            onChange={(e) => updateSearchParam("adults", e.target.value)}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <MenuItem key={num} value={num}>
                {num}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="class-label">Class</InputLabel>
          <Select
            labelId="class-label"
            value={searchParams.cabinClass}
            label="Class"
            onChange={(e) => updateSearchParam("cabinClass", e.target.value)}
          >
            <MenuItem value="economy">Economy</MenuItem>
            <MenuItem value="business">Business</MenuItem>
            <MenuItem value="premium_economy">Premium Economy </MenuItem>
            <MenuItem value="first">First</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Main Inputs */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <LocationInput
            placeholder="Where from?"
            value={searchParams.from}
            onChange={(val) => updateSearchParam("from", val)}
            options={airportOptions}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <LocationInput
            placeholder="Where to?"
            value={searchParams.to}
            onChange={(val) => updateSearchParam("to", val)}
            options={airportOptions}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="date"
            size="small"
            label="Departure"
            value={searchParams.date}
            onChange={(e) => updateSearchParam("date", e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="date"
            size="small"
            label="Return"
            value={searchParams.returnDate}
            onChange={(e) => updateSearchParam("returnDate", e.target.value)}
            InputLabelProps={{ shrink: true }}
            disabled={searchParams.tripType === "One way"}
          />
        </Grid>
      </Grid>

      {/* Search Button */}
      <Box mt={4} display="flex" justifyContent="center" position="relative">
        <Button
          variant="contained"
          startIcon={<SearchIcon />}
          sx={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: "50px",
          }}
          onClick={handleSearch}
        >
          Explore
        </Button>
      </Box>
    </Box>
  );
};

export default SearchBox;
