import { getRarityColor } from "@/lib/getRarityColor";
import { MinimalItemInfo } from "@/types/item";
import { Image, Text, View } from "react-native";

type Props = {
  item: MinimalItemInfo;
};

function ItemCard({ item }: Props) {
  const { name, rarity, value, item_type, ammo_type, icon } = item;
  const rarityColor = getRarityColor(rarity);

  return (
    <View
      className={
        "flex flex-col gap-2 border-2 rounded-lg p-4 w-full bg-background/90"
      }
      style={{
        borderColor: rarityColor,
        backgroundColor: `${rarityColor}20`,
      }}
    >
      <Image
        source={{
          uri: icon,
        }}
        className="w-20 h-20 absolute bottom-2 right-2 object-contain"
      />
      <Text className="text-text text-lg font-bold">{name}</Text>
      <Text className="text-text-secondary text-sm">Rarity: {rarity}</Text>
      <Text className="text-text-secondary text-sm">Value: {value}</Text>
      {item_type && (
        <Text className="text-text-secondary text-sm">
          Item Type: {item_type}
        </Text>
      )}
      {ammo_type && (
        <Text className="text-text-secondary text-sm">
          Ammo Type: {ammo_type}
        </Text>
      )}
    </View>
  );
}

export default ItemCard;
