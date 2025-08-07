import { useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Box,
  Collapse,
  Divider,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import useBreakpoints from "../hooks/useBreakpoints";

const FlightCard = ({ flight }) => {
  const [expanded, setExpanded] = useState(false);
  const { isMobile, isTablet } = useBreakpoints();

  const toggleExpand = () => setExpanded(!expanded);
  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDuration = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs > 0 ? `${hrs}h ` : ""}${mins}m`;
  };

  return (
    <Card
      onClick={toggleExpand}
      sx={{
        minWidth: isMobile ? "360px" : isTablet ? "600px" : "900px",
        mb: 2,
        cursor: "pointer",
        transition: "0.3s",
        boxShadow: 3,
        ":hover": { boxShadow: 6 },
      }}
    >
      <CardContent>
        <Box
          display="flex"
          flexDirection={isMobile ? "column" : "row"}
          justifyContent="space-between"
          alignItems={isMobile ? "flex-start" : "center"}
          flexWrap="wrap"
          gap={isMobile ? 1 : 2}
        >
          {/* Airline */}
          <Box display="flex" alignItems="center">
            <img
              src={flight.logo}
              alt="Airline Logo"
              style={{
                height: 24,
                marginRight: 8,
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Time */}
          <Box
            sx={{
              flex: isMobile ? "1" : "1 1 150px",
              minWidth: "120px",
            }}
          >
            <Typography variant="h6" noWrap>
              {`${formatDateTime(flight.departure)} -
                ${formatDateTime(flight.arrival)}`}
            </Typography>
          </Box>

          {/* Duration */}
          <Box sx={{ flex: isMobile ? "1" : "1 1 100px", minWidth: "100px" }}>
            <Typography variant="body2" noWrap>
              {formatDuration(flight.duration)}
            </Typography>
          </Box>

          {/* Stops */}
          <Box sx={{ flex: isMobile ? "1" : "1 1 100px", minWidth: "80px" }}>
            <Typography variant="body2">{flight.stops}</Typography>
          </Box>

          {/* Price */}
          <Box sx={{ flex: isMobile ? "1" : "1 1 100px", minWidth: "100px" }}>
            <Typography variant="h6" color="primary" fontWeight="bold" noWrap>
              {flight.price}
            </Typography>
          </Box>

          {/* Expand Button */}
          <Box sx={{ flexShrink: 0 }}>
            <IconButton onClick={toggleExpand}>
              <ExpandMoreIcon
                sx={{
                  transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "0.3s",
                }}
              />
            </IconButton>
          </Box>
        </Box>

        {/* Expanded details */}
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Divider sx={{ my: 1 }} />
          <Box>
            <Typography variant="body2" color="text.secondary" mb={1}>
              {flight.name}
            </Typography>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default FlightCard;
