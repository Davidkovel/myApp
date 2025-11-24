import React, { useState } from "react";
import { 
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList
} from "react-native";

export default function App() {
  const [bgColor, setBgColor] = useState("#ffffff");
  const [clickCount, setClickCount] = useState(0);
  const [inputText, setInputText] = useState("");
  const [list, setList] = useState([]);
  const [hover, setHover] = useState(false);

  const [formText, setFormText] = useState("");
  const [formError, setFormError] = useState("");

  const randomColor = () => {
    const color =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    setBgColor(color);
    setClickCount(clickCount + 1);
  };

  const addToList = () => {
    if (inputText.trim() !== "") {
      setList([...list, inputText]);
      setInputText("");
    }
  };

  const checkForm = () => {
    if (formText.trim() === "") {
      setFormError("Поле не заповнене!");
    } else {
      setFormError("");
      setBgColor("green");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      
      {/* Кнопка змінити колір */}
      <TouchableOpacity style={styles.button} onPress={randomColor}>
        <Text style={styles.btnText}>Змінити колір</Text>
      </TouchableOpacity>

      {/* Лічильник */}
      <Text style={styles.counter}>Кліків: {clickCount}</Text>

      {/* Поле вводу + список */}
      <TextInput
        style={styles.input}
        placeholder="Введіть текст і натисніть Enter"
        value={inputText}
        onChangeText={setInputText}
        onSubmitEditing={addToList}
      />

      <FlatList
        data={list}
        renderItem={({ item }) => (
          <Text style={styles.listItem}>{item}</Text>
        )}
        keyExtractor={(item, index) => index.toString()}
      />

      {/* Зображення з ефектом наведення */}
      <TouchableOpacity
        onPressIn={() => setHover(true)}
        onPressOut={() => setHover(false)}
      >
        <Image
          source={{
            uri: hover
              ? "https://reactnative.dev/img/tiny_logo.png"
              : "https://picsum.photos/200"
          }}
          style={styles.image}
        />
      </TouchableOpacity>

      {/* Form */}
      <TextInput
        style={styles.input}
        placeholder="Поле форми"
        value={formText}
        onChangeText={setFormText}
      />

      {formError !== "" && (
        <Text style={{ color: "red", marginBottom: 5 }}>{formError}</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={checkForm}>
        <Text style={styles.btnText}>Перевірити форму</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 60
  },
  button: {
    backgroundColor: "#333",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10
  },
  btnText: {
    color: "white",
    fontSize: 18
  },
  counter: {
    fontSize: 20,
    marginBottom: 20
  },
  input: {
    width: "80%",
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 10,
    backgroundColor: "white"
  },
  listItem: {
    fontSize: 18,
    padding: 5
  },
  image: {
    width: 150,
    height: 150,
    marginVertical: 20,
    borderRadius: 12
  }
});
