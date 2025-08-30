import React, { useState } from "react";
import { StyleSheet, Text, SafeAreaView, Pressable } from "react-native";
import Formulario from "./src/components/Formulario.js";
export default function App() {
  // Los hooks van en la parte superior
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        APP de Citas médicas {""}
        <Text style={styles.titleBold}>Veterinaria</Text>
      </Text>
      <Pressable
        style={styles.btnNuevaCita}
        onPress={() => setModalVisible(!modalVisible)}
      >
        <Text style={styles.btnTextNuevaCita}>Nueva Cita</Text>
      </Pressable>
      <Formulario 
      modalVisible={modalVisible} 
      setModalVisible={setModalVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fcfcfcff",
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    color: "#000000ff",
    fontWeight: "600",
  },
  titleBold: {
    fontWeight: "900",
    color: "#6D28D9",
  },
  btnNuevaCita: {
    backgroundColor: "#6D28D9",
    padding: 15,
    marginTop: 10,
    marginHorizontal: 20,
    borderRadius: 10,
  },  
  btnTextNuevaCita: {
    textAlign: "center",
    color: "#ffffffff",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase",
  },
});
