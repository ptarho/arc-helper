import { cn } from "@/lib/cn";
import { Link, LinkProps } from "expo-router";
import { Pressable, Text, View } from "react-native";

type Props = {
  text: string;
  description?: string;
  className?: string;
  href: LinkProps["href"];
};

function LinkCard({ text, description, className, href }: Props) {
  return (
    <Link href={href} asChild>
      <Pressable
        className={cn(
          "flex flex-row items-stretch bg-surface-elevated rounded-lg overflow-hidden border border-border w-full active:opacity-90",
          className
        )}
      >
        <View className="w-1 bg-primary" />
        <View className="flex-1 flex flex-col justify-center py-4 px-4">
          <Text className="text-text text-lg font-bold">{text}</Text>
          {description && (
            <Text className="text-text-secondary text-sm mt-1">
              {description}
            </Text>
          )}
        </View>
      </Pressable>
    </Link>
  );
}

export default LinkCard;
