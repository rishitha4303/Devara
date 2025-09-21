import React, { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { maptiler } from "./maptiler-provider";
import "leaflet/dist/leaflet.css";
const OceanMap = () => {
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
      style={{ height: "80vh", width: "80vw" }}
      scrollWheelZoom={false}
    >
      <TileLayer attribution={maptiler.attribution} url={maptiler.url} />
      <Marker position={position}>
        <Popup>
          A pretty CSS3 popup. <br /> Easily customizable.
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default OceanMap;
