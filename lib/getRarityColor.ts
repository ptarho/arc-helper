import { colors } from "@/constants/theme";
import { ItemRarity } from "@/types/item";

export function getRarityColor(rarity: ItemRarity): string {
  switch (rarity.toLowerCase()) {
    case "common":
      return colors.secondary;
    case "uncommon":
      return colors.green;
    case "rare":
      return colors.blue;
    case "epic":
      return colors.epic;
    case "legendary":
      return colors.yellow;
    default:
      return colors.secondary;
  }
}
