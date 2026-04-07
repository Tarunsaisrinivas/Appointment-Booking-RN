import { Text, TouchableOpacity } from "react-native";

export default function CustomButton({ title, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "black",
        padding: 10,
        borderRadius: 8,
        marginVertical: 5,
      }}
    >
      <Text style={{ color: "white", textAlign: "center" }}>{title}</Text>
    </TouchableOpacity>
  );
}
