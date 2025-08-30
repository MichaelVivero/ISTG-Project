import { 
  Text,
  Modal, 
  SafeAreaView,
  ScrollView, 
  StyleSheet, 
  View, 
  TextInput, 
  Pressable} from "react-native";
import React from "react";

export default function Formulario({ modalVisible, setModalVisible }) {
  return (
    <Modal animationType="fade" visible={modalVisible}>
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Text style={styles.titulo}>
         {""} <Text style={styles.tituloBold}> Nueva Cita</Text> {""}
        </Text>
        <View style={styles.field}>
          <Text style={styles.label} >Nombre Paciente</Text>
          <TextInput style={styles.input} 
          placeholder="Paciente" 
          keyboardType="phone-pad"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label} >Propetario</Text>
          <TextInput style={styles.input} 
          placeholder="Propetario" 
          keyboardType="phone-pad"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label} >Correo Electronico</Text>
          <TextInput style={styles.input} 
          placeholder="Correo" 
          keyboardType="phone-pad"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label} >Celular</Text>
          <TextInput style={styles.input} 
          placeholder="celular" 
          keyboardType="phone-pad"
          />
        </View>
        
        <View style={styles.field}>
          <Text style={styles.label} >Síntomas</Text>
          <TextInput style={styles.input} 
          placeholder="Síntomas" 
          keyboardType="phone-pad"
          />
        </View>

 
       // Botón para cerrar el modal

        <Pressable 
        style={styles.btnCerrar}
        onPress={() => setModalVisible(!modalVisible)}
        >
          <Text style={styles.btnTextCerrar}>Cerrar</Text>
        </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#b8a4dfff",
  },

  titulo: {
    textAlign: "center",
    fontSize: 30,
    color: "#374151",
    fontweight: "600",
  },

  tituloBold: {
    fontWeight: "900",
    color: "#420769ff",
  },

  field: {
    marginTop: 20,
    marginHorizontal: 30,
  },

  label: {
    color: "#2a055cff",
    fontWeight: "600",
    fontSize: 20,
    marginTop: 20,
    marginLeft: 20,
  },

  input: {
    backgroundColor: "#ffffffff",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    marginHorizontal: 20,
  },

  btnCerrar: {
    marginTop: 10,
    marginHorizontal:20,
    backgroundColor: "#f59e0b",
    padding: 15,
    borderRadius: 10,
  },

  btnTextCerrar: {
    color: "#FFF",
    fontWeight: "900",
    textAlign: "center",
    fontSize: 20,
    textTransform: "uppercase",
  },
});

