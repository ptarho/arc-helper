import ItemCard from "@/components/ItemCard";
import PageContainer from "@/components/PageContainer";
import { colors } from "@/constants/theme";
import { getItems } from "@/lib/api";
import { useDebounce } from "@/lib/debounce";
import { MinimalItemInfo } from "@/types/item";
import Ionicons from "@expo/vector-icons/Ionicons";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

type ItemsPageResponse = {
  data: MinimalItemInfo[];
  pagination: {
    hasNextPage: boolean;
    hasPrevPage: boolean;
    limit: number;
    page: number;
    total: number;
    totalPages: number;
  };
};
export default function ItemsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const { data, error, isFetching, isPending } = useQuery<ItemsPageResponse>({
    queryKey: ["items", page, debouncedSearch],
    queryFn: () => {
      return getItems({
        limit: 10,
        page,
        minimal: true,
        search: String(debouncedSearch),
      });
    },
    placeholderData: keepPreviousData,
  });
  // TODO: Explore how to avoid making 2 request on input change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  if (isPending)
    return (
      <PageContainer>
        <ActivityIndicator size="large" color={colors.primary} />
      </PageContainer>
    );
  if (error)
    return (
      <PageContainer>
        <Text>Error: {error.message}</Text>
      </PageContainer>
    );

  // console.log(data);
  return (
    <PageContainer>
      <Text className="text-text text-2xl font-bold">Items page</Text>
      <TextInput
        className="w-[95%] px-4 pb-4 my-4 border-2 text-white border-white rounded-lg"
        placeholder="Search items"
        placeholderTextColor="white"
        onChangeText={(text) => setSearch(String(text))}
        value={search}
      />
      <FlatList
        className="w-full px-4 pb-4 mb-20"
        data={data?.data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemCard item={item} />}
        contentContainerStyle={{
          gap: 16,
        }}
        onEndReachedThreshold={0.8}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text className="text-text-secondary text-center text-base">
            No items found
          </Text>
        }
      />
      <View className="flex flex-row items-center gap-2 absolute bottom-0 mx-auto mb-4 p-2 bg-background">
        <Pressable
          className="flex flex-row items-center gap-2"
          onPress={() => setPage((prev) => prev - 1)}
          disabled={!data?.pagination.hasPrevPage || isFetching}
        >
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
          <Text className="text-text text-base">Previous</Text>
        </Pressable>
        <Text className="text-text text-base border-x px-2 border-white">
          Page {page}
        </Text>
        <Pressable
          className="flex flex-row items-center gap-2"
          onPress={() => setPage((prev) => prev + 1)}
          disabled={!data?.pagination.hasNextPage || isFetching}
        >
          <Text className="text-text text-base">Next</Text>
          <Ionicons name="chevron-forward" size={24} color={colors.primary} />
        </Pressable>
      </View>
    </PageContainer>
  );
}
