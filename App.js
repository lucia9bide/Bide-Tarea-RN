//Importaciones
import React, { useState } from "react";
import { View, Text, FlatList, Pressable, Modal, TextInput, StyleSheet } from "react-native";
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [tasks, setTasks] = useState([]); //tasks es la lista actual de tareas y setTasks es para actualizarla
  const [modalVisible, setModalVisible] = useState(false); //para controlar el modal
  const [taskText, setTaskText] = useState(""); //guarda lo del input que usa el usuario apra añadir una tarea

  //funcion para que el usuario agregue una tarea que se ejecutara cada que este presione "agregar"
  const addTask = () => {
    //para verificar que no este vacio cuando el usuario escribe algo
    if (taskText.trim() === "") return;

    //funcion para crear una nueva tarea
    //aca guardamos el identificador de la tarea y la tarea en si (texto que ingresa el usuario)
    const newTask = {
      id: Date.now().toString(),
      text: taskText,
    };
    //date es para sacar la fecha y hora actual cosa de que las tareas se ordenen con el tiempo que el usuario la ingresó
    //siendo la mas vieja la primera en mostrarse en el array y las recientes van a ir agregandose debajo de esta
    setTasks([...tasks, newTask]); //se crea un nuevo array con las tareas existentes y agrega la nueva tarea al array
    setTaskText("");
    setModalVisible(false);
  };

  //funcion para borrar la tarea
  //recibe el id y compara con el filter recorriendo el array para excluir la tarea q coincida con el id
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  //el primer presseable es para añadir una tarea y el otro espara borrarla
  //lo que hacen es llamar a la funcion onPress q ventria siendo el onClick 
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Pressable style={styles.newTaskButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Nueva Tarea</Text>
      </Pressable>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.task} android_ripple={{ color: "#6b90ff", borderless: false }} onPress={() => deleteTask(item.id)}>
            <Text style={styles.taskText}>{item.text}</Text>
            <Text style={styles.taskSubText}>Presione para borrar la tarea</Text>
          </Pressable>
        )}
      />

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <TextInput style={styles.input} placeholder="Escriba la tarea" value={taskText} onChangeText={setTaskText} />

            <View style={styles.buttonsContainer}>
              <Pressable style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text>Cancelar</Text>
              </Pressable>

              <Pressable style={styles.addButton} onPress={addTask}>
                <Text style={{ color: "white" }}>Agregar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
/*mas explicacion
  lo q pasa en FlatList es basicamente q en este componente, q es para listas, recibe los datos
  keyExtractor={(item) => item.id} lo que hace es sacar una identificacion para cada tarea
  renderItem={({ item }) justamente lo que hace es renderizar esos datos de cada tarea
*/

/*estilos de la app*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  newTaskButton: {
    backgroundColor: "#3498db",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  task: {
    backgroundColor: "#dfe6e9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  taskText: {
    fontSize: 16,
  },
  taskSubText: {
    fontSize: 14,
    color: '#9497a6'
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3b4b7a80",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "#eef4ff",
    padding: 20,
    borderRadius: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: "#50a5ff",
    padding: 10,
    borderRadius: 8,
  },
});
