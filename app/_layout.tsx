import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <>
  <Stack>
    <Stack.Screen 
      name="(tabs)"
      options={{
        headerShown: false,
      }}
    />
    <Stack.Screen
      name="quiz"
      options={{
        headerTitle: "Programming Quiz",
      }}
    />
    <Stack.Screen
      name="result"
      options={{
        headerTitle: "Quiz Result"

      }}
    />
  </Stack>
  <Toast />
  </>
  )
}