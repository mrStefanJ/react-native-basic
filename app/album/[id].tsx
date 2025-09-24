import { Collapsible } from "@/components/Collapsible";
import { MissingNumbersModal } from "@/components/MissingNumbersModal";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function AlbumDetailScreen() {
  const { totalImages } = useLocalSearchParams<{totalImages: string}>();
  const maxImages = parseInt(totalImages || "0", 10);
  const [currentText, setCurrentText] = useState("");
  const [numbers, setNumbers] = useState<number[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  const submitNumber = () => {
    if (!currentText.trim()) {
      Alert.alert("The field mustn't be empty!");
      return;
    }

    const parts = currentText.split(/[, ]+/).map((p) => parseInt(p, 10));

    const validNumbers = parts.filter(
      (num) => !isNaN(num) && num >= 1 && num <= maxImages
    );

    if (validNumbers.length === 0) {
      Alert.alert(
        `The number you enter is not valid. Allowed numbers are from 1 to ${maxImages}.`
      );
      return;
    }

    // Ukloni brojeve koji već postoje
    const newNumbers = validNumbers.filter((num) => !numbers.includes(num));

    if (newNumbers.length === 0) {
      Alert.alert(
        "All the numbers you entered already exist or are out of range."
      );
    } else {
      setNumbers([...numbers, ...newNumbers].sort((a, b) => a - b));
    }

    setCurrentText("");
  };

  const groupNumbers = () => {
    const groups: Record<string, number[]> = {};
    numbers.forEach((num) => {
      const start = Math.floor((num - 1) / 10) * 10 + 1;
      const end = start + 9;
      const key = `${start}-${end}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(num);
    });
    return groups;
  };

  const isGroupComplete = (groupKey: string, nums: number[]) => {
    const [start, end] = groupKey.split("-").map((v) => parseInt(v, 10));
    const expected = Array.from(
      { length: end - start + 1 },
      (_, i) => start + i
    );
    return expected.every((n) => nums.includes(n));
  };

  const grouped = groupNumbers();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <Image
          source={require("@/assets/images/numbers.png")}
          style={styles.headerImage}
          resizeMode="contain"
        />
      }
    >
      <Button title="Back" onPress={() => router.push("/")} />
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          value={currentText}
          onChangeText={setCurrentText}
          placeholder="Enter numbers"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
        />
        <Text style={styles.info}>*For example 2,10,15,23</Text>
        <Button title="Submit numbers" onPress={submitNumber} />

        <View style={{ marginVertical: 10 }}>
          <Button
            title="Missing numbers"
            onPress={() => setModalVisible(true)}
          />
        </View>

        {numbers.length === 0 ? (
          <Text style={styles.emptyMessage}>You did not enter the number of thumbnails.</Text>
        ) : (
          Object.keys(grouped).map((group) => {
            const complete = isGroupComplete(group, grouped[group]);
            return (
              <View key={group} style={styles.groupContainer}>
                <Collapsible
                  title={
                    <View style={styles.groupTitle}>
                      <Text style={styles.groupText}>{group}</Text>
                      {complete && (
                        <Ionicons
                          name="checkmark-circle"
                          size={20}
                          color="green"
                          style={{ marginLeft: 8 }}
                        />
                      )}
                    </View>
                  }
                >
                  <View style={styles.numbersContainer}>
                    {grouped[group].map((num) => (
                      <Text key={num} style={styles.numberItem}>
                        {num}
                      </Text>
                    ))}
                  </View>
                </Collapsible>
              </View>
            );
          })
        )}

        <MissingNumbersModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          numbers={numbers}
          onSelectNumber={(num) =>
            setNumbers([...numbers, num].sort((a, b) => a - b))
          }
          maxImages={maxImages}
        />
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#111" },
  title: { color: "#fff", fontSize: 22, marginBottom: 15 },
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
  item: { color: "#fff", marginVertical: 5, fontSize: 16 },
  headerImage: {
    alignSelf: "center",
    marginVertical: 0,
    height: 310,
    marginBottom: -20,
  },
  groupContainer: {
    marginTop: 15,
  },
  numbersContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingVertical: 5,
  },
  numberItem: {
    width: 50,
    margin: 5,
    padding: 10,
    backgroundColor: "#444",
    borderRadius: 5,
    color: "#fff",
    textAlign: "center",
  },
  groupTitle: {
    flexDirection: "row",
    alignItems: "center",
  },
  groupText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  emptyMessage: {
    color: "#aaa",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  info:{
    color: "#fff",
    marginBottom: 6
  }
});
