import React from 'react'
import { Image, Text, View } from 'react-native'

export default function about() {
  return (
    <View
    style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fff",
    }}
    >
    <Image
        source={require('@/assets/images/about.png')}
        style={{width: 300, height: 300, justifyContent: "center", alignContent: "center", marginBottom: 20}}
        />
      
      <Text style={{fontSize: 18, fontFamily: "monospace", textAlign: "center", paddingHorizontal: 20, color: "#333"}}>
      This programming quiz is an educational game designed to test and improve your coding knowledge. Answer multiple-choice questions covering various programming concepts, languages, and best practices. Challenge yourself, learn from instant feedback, and track your progress as you master programming fundamentals!
      </Text>
    </View>
  )
}
