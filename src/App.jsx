import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import OceanMap from "./components/OceanMap";
import Home from "./components/Home";

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link>
        <Link to="/oceanmap">Ocean Map</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/oceanmap" element={<OceanMap />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
