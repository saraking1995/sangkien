import type { DroneProfile } from "./types";

// Approximate sensor specs for popular survey drones (spec section 9).
export const drones: DroneProfile[] = [
  {
    id: "air2s",
    name: "DJI Air 2S",
    sensorWidthMm: 13.2,
    focalLengthMm: 8.38,
    imageWidthPx: 5472,
    imageHeightPx: 3648,
    sensorDesc: "1\" CMOS, 20 MP, tiêu cự tương đương 22mm, cảm biến tránh vật cản 4 hướng",
  },
  {
    id: "mavic3e",
    name: "DJI Mavic 3 Enterprise",
    sensorWidthMm: 17.3,
    focalLengthMm: 12.29,
    imageWidthPx: 5280,
    imageHeightPx: 3956,
    sensorDesc: "4/3 CMOS, 20 MP, tiêu cự tương đương 24mm",
  },
  {
    id: "phantom4rtk",
    name: "DJI Phantom 4 RTK",
    sensorWidthMm: 13.2,
    focalLengthMm: 8.8,
    imageWidthPx: 5472,
    imageHeightPx: 3648,
    sensorDesc: "1\" CMOS, 20 MP, RTK định vị ≤ 2cm",
  },
  {
    id: "matrice350p1",
    name: "DJI Matrice 350 RTK + Zenmuse P1",
    sensorWidthMm: 35.9,
    focalLengthMm: 35,
    imageWidthPx: 8192,
    imageHeightPx: 5460,
    sensorDesc: "Full-frame 45 MP, RTK/PPK",
  },
];

export const droneById = (id: string) => drones.find((d) => d.id === id);
