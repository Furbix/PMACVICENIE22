import { TextInput, View } from "react-native";
import { StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchIcon({ filtrovanieTextInput }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <TextInput
          placeholder="Filtrovanie"
          placeholderTextColor="#ffffff"
          style={styles.input}
          onChangeText={filtrovanieTextInput}
        />
      </View>
      <View style={styles.bridge}></View>
      <View style={styles.iconContainer}>
        
        <Ionicons name="search" size={20} color="#ffffff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    height: 45,
    paddingHorizontal: 20,
    backgroundColor: "313a8f",
  },

  container: {
    flex: 1,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#a9b6f0",
    shadowColor: "#0000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  bridge: {
    height: 7,
    width: 4,
    backgroundColor: "#a9b6f0",
    shadowColor: "#030303",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,

  },

  input: {
    flex: 1,
    color: "#ffff",
    fontSize: 15,
  },

  iconContainer: {
    width: 40,
    height: 44,
    borderRadius: 999,
    backgroundColor: "#a9b6f0",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0000",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0.2, height: 2 },
    elevation: 4,
  },
});