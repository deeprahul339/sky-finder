import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Avatar,
  IconButton,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import {
  Brightness4 as Brightness4Icon,
  Apps as AppsIcon,
  Menu as MenuIcon,
  Flight as FlightIcon,
  Hotel as HotelIcon,
  HomeWork as HomeWorkIcon,
  TravelExplore as TravelExploreIcon,
} from "@mui/icons-material";

import useBreakpoints from "../hooks/useBreakpoints";

const iconStyle = {
  color: "#0060f0",
};

const navLinks = [
  {
    label: "Explore",
    icon: <TravelExploreIcon sx={iconStyle} />,
    to: "/explore",
  },
  { label: "Flights", icon: <FlightIcon sx={iconStyle} />, to: "/flights" },
  { label: "Hotels", icon: <HotelIcon sx={iconStyle} />, to: "/hotels" },
  {
    label: "Vacation rentals",
    icon: <HomeWorkIcon sx={iconStyle} />,
    to: "/vacation-rentals",
  },
];

const Header = () => {
  const { isMobile, isTablet } = useBreakpoints();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const drawer = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {navLinks.map((item) => (
          <ListItem key={item.to} disablePadding>
            <ListItemButton component={NavLink} to={item.to}>
              {item.icon}
              <ListItemText primary={item.label} sx={{ ml: 1 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box
      sx={{
        position: "sticky",
        width: "100%",
        top: 0,
        left: 0,
        zIndex: 1200,
        backgroundColor: "#ffffff",
        boxShadow: 2,
      }}
    >
      <AppBar sx={{ backgroundColor: "#ffffff" }} elevation={1}>
        <Toolbar sx={{ justifyContent: "" }}>
          {/* Left - Logo & Travel */}
          <Box display="flex" alignItems="center">
            <img
              src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
              alt="Google"
              height="30"
            />
          </Box>

          {/* Center - Navigation */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              marginLeft: isTablet ? "10px" : "30px",
            }}
          >
            <Box>
              {!isMobile ? (
                <Stack direction="row" spacing={2}>
                  {navLinks.map(({ label, icon, to }) => (
                    <Button
                      key={to}
                      startIcon={icon}
                      component={NavLink}
                      to={to}
                      sx={{
                        border: "1px solid #D3D3D3",
                        color: "#000000",
                        borderRadius: "24px",
                        textTransform: "none",
                        backgroundColor:
                          location.pathname === to ? "#f5f5f5" : "transparent",
                        "&:hover": {
                          backgroundColor: "#f0f0f0",
                        },
                      }}
                    >
                      {label}
                    </Button>
                  ))}
                </Stack>
              ) : (
                <IconButton onClick={toggleDrawer(true)}>
                  <MenuIcon />
                </IconButton>
              )}
            </Box>

            {/* Right - Icons */}
            <Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <IconButton>
                  <Brightness4Icon />
                </IconButton>
                <IconButton>
                  <AppsIcon />
                </IconButton>
                <Avatar
                  src="https://www.gravatar.com/avatar?d=mp"
                  alt="Profile"
                  sx={{ width: 32, height: 32 }}
                />
              </Stack>
            </Box>
          </Box>
        </Toolbar>

        {/* Mobile Drawer */}
        <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
          {drawer}
        </Drawer>
      </AppBar>
    </Box>
  );
};

export default Header;
