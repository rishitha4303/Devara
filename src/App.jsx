import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import OceanMap from "./components/OceanMap";
import Home from "./components/Home";
import DnaAnalyzer from "./components/DnaAnalyzer";

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link>
        <Link to="/oceanmap">Ocean Map</Link>
        <Link to="/dna-analyzer">DNA Analyzer</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/oceanmap" element={<OceanMap />} />
        <Route path="/dna-analyzer" element={<DnaAnalyzer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
