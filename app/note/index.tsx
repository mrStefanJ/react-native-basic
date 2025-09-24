import {
  Alert,
  Button,
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { ThemedView } from "@/components/ThemedView";

interface Item {
  id: number;
  text: string;
  checked: boolean;
}

export default function NoteScreen() {
  const [items, setItems] = useState<Item[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [nextId, setNextId] = useState(1);

  const addItem = () => {
    const text = currentText.trim();
    if (!text) {
      Alert.alert("Greška", "Ne možeš uneti prazan tekst!");
      return;
    }
    if (items.some((i) => i.text === text)) {
      Alert.alert("Greška", "Ova stavka već postoji!");
      return;
    }

    setItems([...items, { id: nextId, text, checked: false }]);
    setNextId(nextId + 1);
    setCurrentText("");
  };

  const toggleItem = (id: number) => {
    setItems(
      items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );
  };
  return (
    <>
      <ThemedView style={styles.container}>
        <TextInput
          style={styles.input}
          value={currentText}
          onChangeText={setCurrentText}
          placeholder="Unesi tekst"
          placeholderTextColor="#aaa"
        />
        <Button title="Dodaj stavku" onPress={addItem} />

        <View style={styles.list}>
          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <TouchableOpacity
                onPress={() => toggleItem(item.id)}
                style={styles.checkBoxBorder}
              >
                <Text style={styles.checkBoxColor}>
                  {item.checked ? "✓" : " "}
                </Text>
              </TouchableOpacity>
              <Text style={styles.itemText}>{item.text}</Text>
            </View>
          ))}
        </View>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    fontSize: 16,
    borderRadius: 5,
    color: "#fff",
    backgroundColor: "#222",
  },
  list: {
    marginTop: 20,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  itemText: {
    color: "#fff",
    marginLeft: 10,
    fontSize: 16,
  },
  checkBoxBorder: {
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#888",
    backgroundColor: "transparent",
    borderRadius: 5,
  },
  checkBoxColor: {
    fontSize: 18,
    color: "#fff",
  },
});
