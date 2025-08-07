import { useSelector } from "react-redux";
import FlightCard from "./FlightCard";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
} from "@mui/material";
import useBreakpoints from "../hooks/useBreakpoints";

const FlightList = ({ sortBy, setSortBy }) => {
  const { isMobile } = useBreakpoints();

  const { data, isLoading } = useSelector((state) => state.flights);

  const res =
    data?.data?.itineraries?.map((item) => ({
      legs: item.legs,
      price: item.price?.formatted,
    })) ?? [];

  const handleSort = (e) => {
    setSortBy(e.target.value);
  };
  return (
    <Box>
      <Typography variant="h4" mb={1}>
        Top Flights
      </Typography>
      <Box
        display="flex"
        flexDirection={isMobile ? "column" : "row"}
        justifyContent="space-between"
        gap={1}
        alignItems="center"
        mb={1}
      >
        <Typography variant="body2" color="gray" sx={{ maxWidth: "600px" }}>
          Ranked based on price and convenience. Prices include required taxes +
          fees for 1 adult. Optional charges and bag fees may apply. Passenger
          assistance info.
        </Typography>

        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="sort-label">Sort By</InputLabel>
          <Select
            labelId="sort-label"
            value={sortBy}
            label="Sort By"
            onChange={handleSort}
          >
            <MenuItem value="best">Best</MenuItem>
            <MenuItem value="price_high">Cheapest</MenuItem>
            <MenuItem value="fastest">Fastest</MenuItem>
            <MenuItem value="outbound_take_off_time">
              Outbound Take Off Time
            </MenuItem>
            <MenuItem value="outbound_landing_time">
              Outbound Landing Time
            </MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Box>
        {isLoading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="200px"
          >
            <CircularProgress />
          </Box>
        ) : res?.length === 0 ? (
          // No results found
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="200px"
          >
            <Typography variant="h6" color="textSecondary">
              Start your journey by searching for available flights.
            </Typography>
          </Box>
        ) : (
          res?.map((item, index) => {
            const leg = item.legs?.[0];
            if (!leg) return null;

            const flight = {
              logo: leg?.carriers?.marketing?.[0]?.logoUrl || "",
              departure: leg?.departure || "Unknown",
              arrival: leg?.arrival || "Unknown",
              duration: leg?.durationInMinutes || "N/A",
              stops:
                leg?.stopCount === 0 ? "Nonstop" : `${leg?.stopCount} Stop`,
              name: leg?.carriers?.marketing?.[0]?.name || "Unknown Airline",
              price: item.price || "N/A",
            };

            return <FlightCard key={index} flight={flight} />;
          })
        )}
      </Box>
    </Box>
  );
};

export default FlightList;
