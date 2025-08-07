import {
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Typography,
} from "@mui/material";

import useBreakpoints from "../hooks/useBreakpoints";

const filterStyles = (isMobile) => ({
  minWidth: isMobile ? "100%" : 150,
  borderRadius: "999px",
  padding: "0 12px",
  flex: isMobile ? "1 1 100%" : "0 0 auto",
  "& .MuiSelect-select": {
    padding: "8px",
  },
});

const FilterBar = () => {
  const { isMobile } = useBreakpoints();

  return (
    <Box
      display="flex"
      flexWrap="wrap"
      gap={isMobile ? 2 : 1}
      flexDirection="row"
      justifyContent={isMobile ? "center" : "flex-start"}
      alignItems={isMobile ? "stretch" : "center"}
      sx={{
        p: isMobile ? 2 : 1,
        border: "1px solid #ddd",
        borderRadius: 2,
        backgroundColor: "#f9f9f9",
      }}
    >
      <Typography sx={{ minWidth: 80 }}>Filters</Typography>

      <FormControl
        size="small"
        fullWidth={isMobile}
        sx={filterStyles(isMobile)}
      >
        <InputLabel id="stops-label">Stops</InputLabel>
        <Select labelId="stops-label" defaultValue="All" label="Stops">
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Nonstop">Nonstop</MenuItem>
          <MenuItem value="1 stop">1 stop</MenuItem>
        </Select>
      </FormControl>

      <FormControl
        size="small"
        fullWidth={isMobile}
        sx={filterStyles(isMobile)}
      >
        <InputLabel id="airlines-label">Airlines</InputLabel>
        <Select labelId="airlines-label" defaultValue="Any" label="Airlines">
          <MenuItem value="Any">Any</MenuItem>
          <MenuItem value="IndiGo">IndiGo</MenuItem>
          <MenuItem value="Air India">Air India</MenuItem>
        </Select>
      </FormControl>

      <FormControl
        size="small"
        fullWidth={isMobile}
        sx={filterStyles(isMobile)}
      >
        <InputLabel id="bags-label">Bags</InputLabel>
        <Select labelId="bags-label" defaultValue="All" label="Bags">
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Cabin only">Cabin only</MenuItem>
        </Select>
      </FormControl>

      <FormControl
        size="small"
        fullWidth={isMobile}
        sx={filterStyles(isMobile)}
      >
        <InputLabel id="price-label">Price</InputLabel>
        <Select labelId="price-label" defaultValue="Any" label="Price">
          <MenuItem value="Any">Any</MenuItem>
          <MenuItem value="Lowest">Lowest</MenuItem>
          <MenuItem value="Highest">Highest</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default FilterBar;
