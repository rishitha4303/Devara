// This maps a value from one range to another.
const mapRange = (value, in_min, in_max, out_min, out_max) => {
  return ((value - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
};

export const getTemperatureColor = (temp, minTemp, maxTemp) => {
  // Clamp the temperature to the defined range
  const clampedTemp = Math.max(minTemp, Math.min(temp, maxTemp));

  // Normalize temperature to a 0-1 range
  const normalizedTemp = (clampedTemp - minTemp) / (maxTemp - minTemp);

  // HSL interpolation offers smoother gradients
  // We'll interpolate hue from blue (240) to red (0)
  const hue = 240 - normalizedTemp * 240;
  const saturation = 85; // A vibrant saturation
  const lightness = 50; // A standard lightness

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};
