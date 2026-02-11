const API_URL = "https://metaforge.app/api/arc-raiders";
const API_ENDPOINTS = {
  items: "/items",
  quests: "/quests",
  events: "/event-timer",
};

type ItemCallConfig = {
  id?: string;
  limit?: number;
  page?: number;
  item_type?: string;
  rarity?: string;
  minimal?: boolean; // return minimal item data only
  search?: string;
};
export async function getItems(config?: ItemCallConfig) {
  const queryParams = new URLSearchParams();
  if (config) {
    for (const [key, value] of Object.entries(config)) {
      if (value !== undefined && value !== null) {
        queryParams.set(key, String(value));
      }
    }
  }
  const response = await fetch(
    `${API_URL}${API_ENDPOINTS.items}?${queryParams.toString()}`
  );
  const data = await response.json();
  return data;
}
