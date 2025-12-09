// Existing data...
export const IMGS = {
  hero: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1400&q=80",
  milo: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=800&q=60",
  luna: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=60",
  rescue: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=60",
};

export const STATS = [
  { value: "352", label: "Animals reported this month" },
  { value: "48", label: "NGOs & shelters connected" },
  { value: "12 hrs", label: "Avg. response time" },
];

// Import markers here
export { HOME_MARKERS, MAP_PAGE_MARKERS } from './markers.js';

export const ANIMAL_TYPES = ["Injured", "Abandoned", "Trapped", "Medical Emergency"];
export const DASHBOARD_STATS = [
  { value: "12", label: "Open Cases", sub: "Urgent priority", color: "pink" },
  { value: "5", label: "Capacity Left", sub: "15 total beds", color: "green" },
  { value: "48", label: "Monthly Rescues", sub: "This month", color: "blue" },
];
export const CURRENT_REQUESTS = [
  { id: "PH-1700", type: "Injured Dog", location: "New Town", status: "Urgent" },
  { id: "PH-1701", type: "Trapped Cat", location: "MG Road", status: "High" },
  { id: "PH-1702", type: "Abandoned Pups", location: "Indiranagar", status: "Medium" },
];
