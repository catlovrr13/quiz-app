import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { router } from "expo-router";

export default function Result() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { passed } = route.params || { passed: false };


  const handleRetake = () => {
    navigation.navigate("quiz");
  };

  const handleGoHome = () => {
    navigation.navigate("(tabs)");
    router.dismissAll();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {passed ? "congratulations, u passed!" : "awh, u failed! :("}
      </Text>

      <Image 
        source={
          passed
            ? require('@/assets/images/passed.png')
            : require('@/assets/images/failed.png')
        }
        style={{ width: 200, height: 200, marginBottom: 20 }}
      />


      <Pressable style={styles.retakeButton}
      onPress= {passed ? handleGoHome : handleRetake}
      >
        <Text style={styles.buttonText}>
          {passed ? "Go back to Main Page" : "Retake Quiz"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFC6C6",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    fontStyle: "italic",
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "monospace",
    color: "#000",
  },
  retakeButton: {
    backgroundColor: "#EF88AD",
    padding: 15,
    borderRadius: 8,
    width: 200,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
});