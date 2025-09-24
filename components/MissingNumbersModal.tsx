import React from "react";
import {
  Button,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from "react-native";

interface MissingNumbersModalProps {
  visible: boolean;
  onClose: () => void;
  numbers: number[];
  onSelectNumber: (num: number) => void;
  maxImages: number;
}

export const MissingNumbersModal: React.FC<MissingNumbersModalProps> = ({
  visible,
  onClose,
  numbers,
  onSelectNumber,
  maxImages,
}) => {
  const data = Array.from({ length: maxImages }, (_, i) => i + 1);

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Missing Numbers</Text>

          <FlatList
            data={data}
            keyExtractor={(item) => item.toString()}
            numColumns={3}
            contentContainerStyle={styles.gridContainer}
            style={styles.list}
            renderItem={({ item }) => (
              <TouchableOpacity
                disabled={numbers.includes(item)}
                onPress={() => onSelectNumber(item)}
                style={[
                  styles.numberItem,
                  numbers.includes(item) && { backgroundColor: "#888" },
                ]}
              >
                <Text style={styles.numberText}>{item}</Text>
              </TouchableOpacity>
            )}
          />

          <Button title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: "80%",
    maxHeight: "80%",
    backgroundColor: "#222",
    borderRadius: 10,
    padding: 20,
  },
  list: {
    maxHeight: 300,
    marginBottom: 10,
  },
  gridContainer: {
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff",
    textAlign: "center",
  },
  numberItem: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: "#444",
    borderRadius: 5,
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  numberText: {
    color: "#fff",
    textAlign: "center",
  },
});
