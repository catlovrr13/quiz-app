import { RadioButton } from "react-native-paper";
import { Text, View, Pressable, StyleSheet } from "react-native";
import { useEffect, useMemo, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';


function shuffleArray(array: any) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

export default function Quiz() {
    const navigation = useNavigation<any>();
    const [selected, setSelected] = useState<string>("");
    const [currentItem, setCurrentItem] = useState(0);
    const [isMounted, setIsMounted] = useState(false);
    const [copiedItems, setCopied] = useState<
    {question: string; options: string[]; correctOption: string}[]
  >([]);
    const [score, setScore] = useState(0);

    const quizQuestions = useMemo<{question: string; options: string[]; correctOption: string}[]>(() => [
        { 
          question: "What's the output of: console.log(typeof NaN)?",
          options: ['NaN', 'undefined', 'number', 'Not A Number'],
          correctOption: 'number'
        },
        { 
          question: "Why do programmers prefer dark mode?",
          options: ['It uses less battery', 'Because light attracts bugs!', 'Its easier on the eyes', 'It looks professional'],
          correctOption: 'Because light attracts bugs!'
        },
        { 
          question: "What does HTML stand for?",
          options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'],
          correctOption: 'Hyper Text Markup Language'
        },
        { 
          question: "How do you comfort a JavaScript bug?",
          options: ['Restart the server', 'You console it', 'Add more comments', 'Ask Stack Overflow'],
          correctOption: 'You console it'
        },
        { 
          question: "Which HTTP status code means 'Not Found'?",
          options: ['200', '500', '404', '301'],
          correctOption: '404'
        },
        {
          question: "In Git, what does 'git pull' do?",
          options: ['Deletes local changes', 'Fetches and merges remote changes', 'Creates a new branch', 'Pushes code to remote'],
          correctOption: 'Fetches and merges remote changes'
        },
        { 
          question: "What is a recursive function?",
          options: ['A function that calls itself', 'A function that repeats code', 'A function that returns nothing', 'A function with multiple parameters'],
          correctOption: 'A function that calls itself'
        },
        { 
          question: "Why do Java developers wear glasses?",
          options: ['Too much screen time', 'Because they can\'t C#', 'Poor lighting', 'Reading small fonts'],
          correctOption: 'Because they can\'t C#'
        },
        { 
          question: "Why did the programmer quit their job?",
          options: ['Bad salary', 'They didn\'t get arrays (a raise)', 'Long hours', 'Difficult coworkers'],
          correctOption: 'They didn\'t get arrays (a raise)'
        },
        { /
          question: "In object-oriented programming, what is encapsulation?",
          options: ['Hiding data within a class', 'Creating multiple instances', 'Inheriting from parent classes', 'Overloading methods'],
          correctOption: 'Hiding data within a class'
        },
        { 
          question: "What does SQL stand for?",
          options: ['Structured Query Language', 'Simple Question Language', 'System Quality Logic', 'Standard Question Library'],
          correctOption: 'Structured Query Language'
        },
        { 
          question: "What is the difference between '==' and '===' in JavaScript?",
          options: ['No difference', '=== checks type and value, == only checks value', '== is faster', '=== is deprecated'],
          correctOption: '=== checks type and value, == only checks value'
        },
      ], [])

      const correctAnswerToast = () => {
        Toast.show({
          type: 'success',
          text1: 'Correct!',
          position: 'bottom',
          visibilityTime: 1000,
        });
      }

      const wrongAnswerToast = () => {
        Toast.show({
          type: 'error',
          text1: 'Wrong!',
          position: 'bottom',
          visibilityTime: 1000,
        });
      }

      const initializeQuiz = () => {
        let shuffled = shuffleArray(quizQuestions).slice(0, 10).map((q) => ({
          ...q,
          options: shuffleArray([...q.options]),
        }));
        setCopied(shuffled);
        setCurrentItem(0);
        setScore(0);
        setSelected("");
      };

    useEffect(() => {
        initializeQuiz();
          setIsMounted(true);
        }, [quizQuestions]);
    
      if (!isMounted) return null;
    
      const handleNextQuestion = () => {
        if (!selected) {
          return;
        }
    
        const originalQuestion = quizQuestions.find(
          (q) => q.question === copiedItems[currentItem].question
        );
    
        const isCorrect = selected === originalQuestion?.correctOption;
        const newScore = isCorrect ? score + 1 : score;

        if (isCorrect) {
          correctAnswerToast();
        } else {
          wrongAnswerToast();
        }
    
        let current = currentItem + 1;
    
        if (current < copiedItems.length) {
            setScore(newScore);
            setCurrentItem(current);
            setSelected("");
          } else {
            const passed = newScore >= 5;
            navigation.navigate('result', {
              passed: passed,
            });
          }
        }

    return (
        <View style={styles.parentContainer}>
        <Text style={{ marginTop: 10, fontSize: 15}}>
        Score: {score}/10 | Question {currentItem + 1}/10
        </Text>
            <Text style={styles.questionText}>
                {copiedItems[ currentItem ].question}
            </Text>

        {copiedItems[currentItem].options.map((options, index)=>
            <View style={styles.choicesText}>
                <RadioButton.Android 
                value={options}
                status={selected === options ? 'checked' : 'unchecked'}
                onPress={()=> setSelected(options)}
                />
                <Pressable onPress={()=>setSelected(options)} style={{width: 300}}>
                <Text style={{fontSize: 18, fontFamily: "monospace"}}>
                  {options}
                </Text>
              </Pressable>
            </View>
            )}

            <Pressable
            onPress={handleNextQuestion}
            style={[styles.nextQuestion,
            {backgroundColor: selected ? "#f79" : "#ccc"},]
            }
        >
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold", fontFamily: "monospace" }}>
            {currentItem < copiedItems.length - 1 ? "Next Question" : "Finish Quiz"}
            </Text>
        </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    parentContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFC6C6",
    },
    questionText: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
        justifyContent: "center",
        textAlign: "center",
        width: 300,
        fontFamily: "monospace",
    },
    choicesText:{   
        color: "#fff",
        flexDirection: "row",
        width: 350,
        marginVertical: 2,
        alignItems: "center"
    },
    nextQuestion: {
        marginTop: 10,
        padding: 10,
        borderRadius: 8,
        width: 200,
        alignItems: "center",
    }
});