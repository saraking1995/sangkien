import type { DroneProfile } from "@/data/types";

export interface FlightInputs {
  altitudeM: number; // altitude in meters
  overlapFront: number; // %
  overlapSide: number; // %
  flightSpeedMs: number; // m/s
  areaM2: number; // coverage area
}

export interface FlightResults {
  altitudeM: number;
  footprintWidthM: number;
  footprintHeightM: number;
  estimatedPhotos: number;
  estimatedDurationMin: number;
  storageGb: number;
}

// Standard photogrammetry relation (altitude → GSD → footprint):
// GSD(cm/px) = (sensor_width_mm × altitude_m × 100) / (focal_length_mm × image_width_px)
// footprint(m) = (GSD × image_px) / 100
export function computeFlight(d: DroneProfile, input: FlightInputs): FlightResults {
  const gsdCm = (d.sensorWidthMm * input.altitudeM * 100) / (d.focalLengthMm * d.imageWidthPx);

  // Ground footprint of a single photo (meters).
  const footprintWidthM = (gsdCm * d.imageWidthPx) / 100;
  const footprintHeightM = (gsdCm * d.imageHeightPx) / 100;

  const effW = footprintWidthM * (1 - input.overlapSide / 100);
  const effH = footprintHeightM * (1 - input.overlapFront / 100);
  const photoArea = Math.max(effW * effH, 0.0001);
  const estimatedPhotos = Math.ceil((input.areaM2 / photoArea) * 1.1); // +10% margin

  // Flight distance estimate: number of strips × length.
  const stripWidth = effW;
  const numStrips = Math.max(1, Math.ceil(Math.sqrt(input.areaM2) / stripWidth));
  const totalDistance = numStrips * Math.sqrt(input.areaM2);
  const flightSeconds = totalDistance / Math.max(input.flightSpeedMs, 0.5);
  const estimatedDurationMin = Math.ceil((flightSeconds / 60) * 1.3); // +turns

  // Assume ~20 MB per RAW+JPG pair.
  const storageGb = +((estimatedPhotos * 20) / 1024).toFixed(2);

  const altRounded = Math.round(input.altitudeM * 10) / 10;

  return {
    altitudeM: altRounded,
    footprintWidthM: +footprintWidthM.toFixed(1),
    footprintHeightM: +footprintHeightM.toFixed(1),
    estimatedPhotos,
    estimatedDurationMin,
    storageGb,
  };
}
