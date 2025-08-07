import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Box, Divider, Typography } from "@mui/material";

import useBreakpoints from "../hooks/useBreakpoints";

import { searchFlights } from "../store/slice/flightSlice";

import SearchBox from "../components/SearchBox";
import FilterBar from "../components/FilterBar";
import FlightList from "../components/FlightList";

const Flights = () => {
  const { isMobile } = useBreakpoints();
  const dispatch = useDispatch();
  const itineraries = useSelector(
    (state) => state.flights.data?.data?.itineraries
  );

  const [lastSearchParams, setLastSearchParams] = useState(null);
  const [sortBy, setSortBy] = useState("");
  const handleSearch = (params) => {
    const fullParams = {
      ...params,
    };
    dispatch(searchFlights(fullParams));
    setLastSearchParams(params);
  };

  useEffect(() => {
    if (lastSearchParams && itineraries?.length > 0) {
      dispatch(searchFlights({ ...lastSearchParams, sortBy: sortBy }));
    }
  }, [sortBy]);

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="flex-start"
      mt={isMobile ? 6 : 4}
      style={{ width: "100%" }}
    >
      <img
        src="https://www.gstatic.com/travel-frontend/animation/hero/flights_nc_4.svg"
        alt="Flights Hero"
        style={{ width: "100%", height: "auto" }}
      />
      <Typography
        sx={{ marginTop: "-10px" }}
        variant={isMobile ? "h3" : "h2"}
        mt={2}
      >
        Flights
      </Typography>

      <SearchBox onSearch={handleSearch} />
      <Divider sx={{ my: 3 }} />
      <FilterBar />
      <Divider sx={{ my: 3 }} />
      <FlightList sortBy={sortBy} setSortBy={setSortBy} />
    </Box>
  );
};

export default Flights;
