import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import OceanMapComponent from "./components/OceanMapComponent";
import { useMemo, useState } from "react";
import {
  ALL_SPECIES,
  OCEAN_DATA,
  SALINITY_RANGE,
  TEMP_RANGE,
} from "./constants";
import { useDebounce } from "./hooks/useDebounce";
import FilterSidebar from "./components/FilterSidebar";

function App() {
  const [selectedSpecies, setSelectedSpecies] = useState(ALL_SPECIES);
  const [temperatureRange, setTemperatureRange] = useState([
    TEMP_RANGE.MIN,
    TEMP_RANGE.MAX,
  ]);
  const [salinityRange, setSalinityRange] = useState([
    SALINITY_RANGE.MIN,
    SALINITY_RANGE.MAX,
  ]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const debouncedTempRange = useDebounce(temperatureRange, 200);
  const debouncedSalinityRange = useDebounce(salinityRange, 200);

  const filteredData = useMemo(() => {
    return OCEAN_DATA.filter((point) => {
      const speciesMatch =
        selectedSpecies.length === 0 || selectedSpecies.includes(point.species);
      const tempMatch =
        point.temperature >= debouncedTempRange[0] &&
        point.temperature <= debouncedTempRange[1];
      const salinityMatch =
        point.salinity >= debouncedSalinityRange[0] &&
        point.salinity <= debouncedSalinityRange[1];
      return speciesMatch && tempMatch && salinityMatch;
    });
  }, [selectedSpecies, debouncedTempRange, debouncedSalinityRange]);

  const handleTemperatureChange = (range) => {
    if (range[0] > range[1]) {
      setTemperatureRange([range[1], range[0]]);
    } else {
      setTemperatureRange(range);
    }
  };

  const handleSalinityChange = (range) => {
    if (range[0] > range[1]) {
      setSalinityRange([range[1], range[0]]);
    } else {
      setSalinityRange(range);
    }
  };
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
        <Route
          path="/oceanmap"
          element={
            <div className="flex h-screen w-screen bg-gray-900 overflow-hidden">
              <FilterSidebar
                selectedSpecies={selectedSpecies}
                onSpeciesChange={setSelectedSpecies}
                temperatureRange={temperatureRange}
                onTemperatureChange={handleTemperatureChange}
                salinityRange={salinityRange}
                onSalinityChange={handleSalinityChange}
                dataCount={filteredData.length}
                isCollapsed={isSidebarCollapsed}
                onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              />
              <main className="flex-1">
                <OceanMapComponent dataPoints={filteredData} />
              </main>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
