export const bookingHalls = [
  {
    id: "main",
    name: "Main Hall",
    slots: ["12:00", "16:00", "20:00"],
    seats: [
      { id: "a1", label: "A1", available: true },
      { id: "a2", label: "A2", available: false },
      { id: "a3", label: "A3", available: true },
      { id: "b1", label: "B1", available: true },
      { id: "b2", label: "B2", available: true },
      { id: "b3", label: "B3", available: false },
    ],
  },
  {
    id: "studio",
    name: "Studio Hall",
    slots: ["13:30", "17:30", "21:30"],
    seats: [
      { id: "c1", label: "C1", available: false },
      { id: "c2", label: "C2", available: true },
      { id: "c3", label: "C3", available: true },
      { id: "d1", label: "D1", available: true },
      { id: "d2", label: "D2", available: false },
      { id: "d3", label: "D3", available: true },
    ],
  },
];
