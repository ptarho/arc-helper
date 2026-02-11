import { cn } from "@/lib/cn";
import { View, type ViewProps } from "react-native";

type CardProps = ViewProps & {
  elevated?: boolean;
  className?: string;
};

function Card({
  children,
  style,
  elevated = false,
  className,
  ...rest
}: CardProps) {
  return (
    <View
      className={cn(
        "rounded-lg border border-border p-md",
        elevated ? "bg-surface-elevated" : "bg-surface",
        className
      )}
      style={style}
      {...rest}
    >
      {children}
    </View>
  );
}

export default Card;
