import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAlbums } from "@/context/AlbumContext"; // prilagodi putanju

export default function AlbumListScreen() {
  const { albums, addAlbum } = useAlbums(); // uzimamo iz context-a
  const [modalVisible, setModalVisible] = useState(false);
  const [albumName, setAlbumName] = useState("");
  const [totalImages, setTotalImages] = useState("");

  const router = useRouter();

  const handleAddAlbum = () => {
    if (!albumName.trim()) {
      Alert.alert("Error", "Enter the name of albuma.");
      return;
    }
    const parsedNumber = parseInt(totalImages, 10);
    if (isNaN(parsedNumber) || parsedNumber <= 0) {
      Alert.alert("Error", "Enter valid number greater than 0");
      return;
    }

    addAlbum({
      name: albumName.trim(),
      totalImages: parsedNumber,
    });

    // reset forme i zatvaranje modala
    setAlbumName("");
    setTotalImages("");
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Button title="Add Album" onPress={() => setModalVisible(true)} />
      {albums.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.albumItem}
          onPress={() =>
            router.push({
              pathname: "/album/[id]",
              params: {
                id: item.id.toString(),
                totalImages: item.totalImages.toString(),
              },
            })
          }
        >
          <Text style={styles.albumText}>
            {item.name} ({item.totalImages} sličica)
          </Text>
        </TouchableOpacity>
      ))}
      {/* Modal za unos albuma */}
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Album</Text>

            <TextInput
              style={styles.input}
              placeholder="Name of albuma"
              placeholderTextColor="#aaa"
              value={albumName}
              onChangeText={setAlbumName}
            />

            <TextInput
              style={styles.input}
              placeholder="Number of thumbnails"
              placeholderTextColor="#aaa"
              value={totalImages}
              keyboardType="numeric"
              onChangeText={setTotalImages}
            />

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.button, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={[styles.button, styles.confirmButton]}
                onPress={handleAddAlbum}
              >
                <Text style={styles.buttonText}>Add</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#111" },
  albumItem: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: "#333",
    borderRadius: 5,
  },
  albumText: { color: "#fff", fontSize: 18 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#222",
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
  },
  input: {
    backgroundColor: "#333",
    color: "#fff",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 6,
    marginLeft: 10,
  },
  cancelButton: { backgroundColor: "#555" },
  confirmButton: { backgroundColor: "#007AFF" },
  buttonText: { color: "#fff", fontWeight: "600" },
});
