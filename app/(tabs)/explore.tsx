import ParallaxScrollView from "@/components/ParallaxScrollView";
import React from "react";
import { Image, StyleSheet } from "react-native";
import NoteScreen from "../note";

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <Image
          source={require("@/assets/images/text.jpeg")}
          style={styles.headerImage}
          resizeMode="contain"
        />
      }
    >
      <NoteScreen />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    alignSelf: "center",
    marginVertical: 0,
    height: 310,
    marginBottom: -20,
  },
});
