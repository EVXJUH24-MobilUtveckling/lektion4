import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import MyButton from "./Button";
import { Directory, File, Paths } from "expo-file-system";

interface Todo {
  title: string;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [titleInput, setTitleInput] = useState("");

  const file = new File("test.txt");
  file
    .text()
    .then((text) => {})
    .catch();
  const root = new Directory(Paths.document, "my-app");

  useEffect(() => {
    AsyncStorage.getItem("todos").then((result) => {
      if (result !== null) {
        const todos = JSON.parse(result);
        setTodos(todos);
      }
    });
  }, []);

  const createTodo = () => {
    setTodos((current) => {
      const todos = [...current, { title: titleInput }];
      AsyncStorage.setItem("todos", JSON.stringify(todos))
        .then(() => {}) // Valfri
        .catch((err) => console.error(err));
      return todos;
    });
    setTitleInput("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={titleInput}
        onChangeText={setTitleInput}
      />
      <Button title="Create Todo" onPress={createTodo} />

      <View>
        {todos.map((todo, index) => (
          <View key={index}>
            <Text>{todo.title}</Text>
          </View>
        ))}
      </View>

      <Button
        title="Clear"
        onPress={() => {
          AsyncStorage.clear();
          setTodos([]);
        }}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    borderColor: "black",
    borderWidth: 2,
  },
});
