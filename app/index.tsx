import LinkCard from "@/components/LinkCard";
import PageContainer from "@/components/PageContainer";
import images from "@/constants/images";
import { Image, Text, View } from "react-native";

export default function Index() {
  return (
    <PageContainer>
      <View className="w-full">
        <Image
          source={images.header}
          className="w-full max-w-full h-32 mx-auto md:ml-0 md:!w-full md:!h-72"
        />
      </View>
      <View className="mt-6 px-4">
        <Text className="text-text text-2xl font-bold">
          Welcome to the Arc Raiders Wiki!
        </Text>
        <Text className="text-text-secondary mt-2 text-base">
          Choose a topic to learn more about Arc Raiders.
        </Text>
      </View>
      <View className="mt-6 w-full gap-3 px-4">
        <LinkCard
          text="Items"
          href="/items"
          description="List of all items in Arc Raiders."
        />

        <LinkCard
          text="Quests"
          href="/quests"
          description="Learn about the quests in Arc Raiders."
        />

        <LinkCard
          text="Events"
          href="/events"
          description="Check out active events and scheduled ones."
        />
      </View>
    </PageContainer>
  );
}
