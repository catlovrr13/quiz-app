import { useNavigation } from "expo-router";
import { Image, Pressable, View } from "react-native";

export default function Index() {
  const navigation = useNavigation<any>();

  const onPressStartQuiz = () => {
    navigation.navigate("quiz");
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <View style={{justifyContent: "center", alignContent: "center"}}>
        <Image
        source={require('@/assets/images/startIcon.png')}
        style={{width: 300, height: 300, justifyContent: "center", alignContent: "center", marginBottom: 20}}
        />
        <Pressable
        hitSlop={20}
        onPress={onPressStartQuiz}
        style={{justifyContent: "center", alignItems: "center"}}
        >
          <Image 
          source={require('@/assets/images/startBtn.png')}
          style={{width: 200, height: 80}}
          />
        </Pressable>
      </View>

    </View>
  );
}
