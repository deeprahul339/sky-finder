import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";

import { Box } from "@mui/material";

import Flights from "./pages/Flights";

import Header from "./components/Header";

import { store } from "./store/store";

function App() {
  return (
    <Box>
      <Provider store={store}>
        <Router>
          <Header />
          <Routes>
            <Route path="/explore" element={<div>Explore Page</div>} />
            <Route path="/" element={<div>Flights Page</div>} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/hotels" element={<div>Hotels Page</div>} />
            <Route
              path="/vacation-rentals"
              element={<div>Vacation Rentals</div>}
            />
          </Routes>
        </Router>
      </Provider>
    </Box>
  );
}

export default App;
