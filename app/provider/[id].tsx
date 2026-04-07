import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useBooking } from "../../context/BookingContext";
import { providers } from "../../data/providers";

export default function ProviderDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { book } = useBooking();

  const provider = providers.find((p) => p.id === Number(id));

  const handleBooking = (slot: string) => {
    Alert.alert(
      "Confirm Booking",
      `Book appointment with ${provider?.name} at ${slot}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: () => {
            book(provider, slot);
            Alert.alert("Success", "Booking confirmed successfully!");
            router.push("/(tabs)/bookings");
          },
        },
      ],
    );
  };

  if (!provider) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={60} color="#FF3B30" />
        <Text style={styles.errorText}>Provider not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: provider.image }} style={styles.coverImage} />

      <View style={styles.content}>
        <Text style={styles.name}>{provider.name}</Text>

        <View style={styles.infoRow}>
          <View style={styles.categoryBadge}>
            <Ionicons name="briefcase" size={16} color="#007AFF" />
            <Text style={styles.categoryText}>{provider.category}</Text>
          </View>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#FFB800" />
            <Text style={styles.ratingText}>4.8 (120 reviews)</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Available Time Slots</Text>
        <View style={styles.slotsContainer}>
          {provider.slots.map((slot) => (
            <TouchableOpacity
              key={slot}
              style={styles.slotButton}
              onPress={() => handleBooking(slot)}
            >
              <Ionicons name="time" size={20} color="#007AFF" />
              <Text style={styles.slotText}>{slot}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>
          Professional {provider.category.toLowerCase()} with over 5 years of
          experience. Committed to providing excellent service and customer
          satisfaction.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Location</Text>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={20} color="#8E8E93" />
          <Text style={styles.locationText}>123 Service Street, Downtown</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#FF3B30",
    marginTop: 12,
  },
  coverImage: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    color: "#007AFF",
    marginLeft: 6,
    fontWeight: "500",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    fontSize: 14,
    color: "#8E8E93",
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
  },
  slotsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  slotButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#007AFF",
    gap: 8,
  },
  slotText: {
    fontSize: 14,
    color: "#007AFF",
    fontWeight: "500",
  },
  aboutText: {
    fontSize: 14,
    color: "#8E8E93",
    lineHeight: 22,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  locationText: {
    fontSize: 14,
    color: "#8E8E93",
  },
});
