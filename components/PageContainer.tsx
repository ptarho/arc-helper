import { cn } from "@/lib/cn";
import { View, type ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = React.PropsWithChildren<
  ViewProps & {
    className?: string;
  }
>;

function PageContainer({ className, children, style, ...rest }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={cn("flex-1 items-center bg-background w-full", className)}
      style={[
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

export default PageContainer;
