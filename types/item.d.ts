export type ItemRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export type MinimalItemInfo = {
  ammo_type: string | null;
  icon: string;
  id: string;
  item_type: string;
  name: string;
  rarity: ItemRarity;
  value: number;
};
