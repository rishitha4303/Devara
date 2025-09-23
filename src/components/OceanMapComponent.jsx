import React, { useRef } from "react";
import { MapContainer, Tooltip, TileLayer, CircleMarker } from "react-leaflet";
import { maptiler } from "./maptiler-provider";
import "leaflet/dist/leaflet.css";
import { getTemperatureColor } from "../utils/colorUtils";
import { TEMP_RANGE } from "../constants";
const OceanMapComponent = ({ dataPoints }) => {
  const mapRef = useRef(null);
  const latitude = 51.505;
  const longitude = -0.09;
  const position = [51.505, -0.09];

  return (
    // Make sure you set the height and width of the map container otherwise the map won't show
    <MapContainer
      center={[latitude, longitude]}
      zoom={2}
      ref={mapRef}
      style={{ height: "100vh", width: "100vw" }}
      scrollWheelZoom={false}
    >
      <TileLayer attribution={maptiler.attribution} url={maptiler.url} />
      {dataPoints.map((point) => (
        <CircleMarker
          key={point.id}
          center={point.coords}
          radius={7}
          pathOptions={{
            color: "#FFFFFF",
            fillColor: getTemperatureColor(
              point.temperature,
              TEMP_RANGE.MIN,
              TEMP_RANGE.MAX
            ),
            fillOpacity: 0.9,
            weight: 1,
          }}
        >
          <Tooltip>
            <div className="p-1">
              <h3 className="font-bold text-lg">{point.species}</h3>
              <p>
                <strong>Temperature:</strong> {point.temperature.toFixed(1)}°C
              </p>
              <p>
                <strong>Salinity:</strong> {point.salinity.toFixed(1)} PSU
              </p>
              <p className="text-xs text-gray-400">
                ({point.coords[0].toFixed(2)}, {point.coords[1].toFixed(2)})
              </p>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
};

export default OceanMapComponent;
