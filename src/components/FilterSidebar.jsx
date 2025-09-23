import React from "react";
import { ALL_SPECIES, TEMP_RANGE, SALINITY_RANGE } from "../constants";

const FilterSidebar = ({
  selectedSpecies,
  onSpeciesChange,
  temperatureRange,
  onTemperatureChange,
  salinityRange,
  onSalinityChange,
  dataCount,
  isCollapsed,
  onToggle,
}) => {
  const handleSpeciesCheckbox = (species) => {
    const newSelection = selectedSpecies.includes(species)
      ? selectedSpecies.filter((s) => s !== species)
      : [...selectedSpecies, species];
    onSpeciesChange(newSelection);
  };

  const handleSelectAllSpecies = () => {
    if (selectedSpecies.length === ALL_SPECIES.length) {
      onSpeciesChange([]);
    } else {
      onSpeciesChange(ALL_SPECIES);
    }
  };

  const renderRangeSlider = (
    label,
    range,
    rangeConst,
    onChange,
    step,
    unit
  ) => (
    <div>
      <h2 className="text-lg font-semibold mb-3 text-gray-300">
        {label} ({unit})
      </h2>
      <div className="flex justify-between text-sm text-gray-400 mb-2">
        <span>
          Min: {range[0].toFixed(1)}
          {unit}
        </span>
        <span>
          Max: {range[1].toFixed(1)}
          {unit}
        </span>
      </div>
      <div className="relative h-8 flex items-center">
        <input
          type="range"
          min={rangeConst.MIN}
          max={rangeConst.MAX}
          step={step}
          value={range[0]}
          onChange={(e) => onChange([Number(e.target.value), range[1]])}
          className="absolute w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg dark:bg-gray-600 z-10"
        />
        <input
          type="range"
          min={rangeConst.MIN}
          max={rangeConst.MAX}
          step={step}
          value={range[1]}
          onChange={(e) => onChange([range[0], Number(e.target.value)])}
          className="absolute w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg dark:bg-gray-600 z-10"
        />
      </div>
    </div>
  );

  return (
    <aside
      className={`relative bg-gray-800 text-white h-full shadow-2xl flex flex-col transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-96"
      }`}
      aria-label="Filter sidebar"
    >
      <button
        onClick={onToggle}
        className="absolute -right-4 top-1/2 z-20 -translate-y-1/2 transform cursor-pointer rounded-full bg-gray-700 p-1 text-white transition-colors hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!isCollapsed}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-6 w-6 transform transition-transform duration-300 ${
            isCollapsed ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <div
        className={`flex h-full flex-col overflow-hidden transition-opacity duration-200 ${
          isCollapsed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        aria-hidden={isCollapsed}
      >
        <div className="space-y-8 p-6 pb-2">
          <div className="flex items-center justify-between border-b border-gray-700 pb-4">
            <h1 className="text-2xl font-bold text-cyan-400 whitespace-nowrap">
              Ocean Explorer
            </h1>
            <div className="text-right">
              <span className="text-2xl font-semibold text-white">
                {dataCount}
              </span>
              <p className="text-xs text-gray-400">Data Points</p>
            </div>
          </div>
        </div>

        <div className="flex-grow space-y-8 overflow-y-auto p-6 pt-4">
          <div>
            <h2 className="text-lg font-semibold mb-3 text-gray-300">
              Filter by Species
            </h2>
            <button
              onClick={handleSelectAllSpecies}
              className="w-full text-sm bg-cyan-600 hover:bg-cyan-700 rounded-md py-2 px-2 mb-3 transition-colors duration-200"
            >
              {selectedSpecies.length === ALL_SPECIES.length
                ? "Deselect All"
                : "Select All"}
            </button>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {ALL_SPECIES.map((species) => (
                <label
                  key={species}
                  className="flex items-center space-x-3 cursor-pointer p-1 rounded-md hover:bg-gray-700"
                >
                  <input
                    type="checkbox"
                    checked={selectedSpecies.includes(species)}
                    onChange={() => handleSpeciesCheckbox(species)}
                    className="form-checkbox h-5 w-5 text-cyan-500 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500 focus:ring-2"
                  />
                  <span className="text-gray-200">{species}</span>
                </label>
              ))}
            </div>
          </div>

          {renderRangeSlider(
            "Temperature",
            temperatureRange,
            TEMP_RANGE,
            onTemperatureChange,
            0.1,
            "°C"
          )}

          {renderRangeSlider(
            "Salinity",
            salinityRange,
            SALINITY_RANGE,
            onSalinityChange,
            0.1,
            "PSU"
          )}
        </div>
      </div>

      {isCollapsed && (
        <div
          className="absolute inset-0 flex h-full items-center justify-center"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-cyan-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6z"
            />
          </svg>
        </div>
      )}
    </aside>
  );
};

export default FilterSidebar;
