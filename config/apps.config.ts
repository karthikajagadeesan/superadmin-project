export interface AppConfig {
  id: string;
  name: string;
  icon: string;
  route: string;
  apiBaseUrl: string;
}

export const REGISTERED_APPS: AppConfig[] = [
  {
    id: "booking-app",
    name: "Booking App",
    icon: "Calendar",
    route: "/booking",
    apiBaseUrl: process.env.BOOKING_APP_API_URL || "",
  },
  {
    id: "ticketing-app",
    name: "Ticketing App",
    icon: "Ticket",
    route: "/ticketing",
    apiBaseUrl: process.env.TICKETING_APP_API_URL || "",
  },
  {
    id: "plugin-app",
    name: "Plugin App",
    icon: "Puzzle",
    route: "/plugin",
    apiBaseUrl: process.env.PLUGIN_APP_API_URL || "",
  },
];
