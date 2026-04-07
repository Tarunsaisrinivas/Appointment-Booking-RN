import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { providers } from "../data/providers";

export default function Providers() {
  const router = useRouter();

  return (
    <FlatList
      data={providers}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => router.push(`/provider/${item.id}`)}>
          <View style={{ padding: 15 }}>
            <Text>{item.name}</Text>
            <Text>{item.category}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}
