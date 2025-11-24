import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { initDB, adicionarLivro } from '../config/database';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";

const StarInput = ({ value, onChange }) => {
  return (
    <View style={{ flexDirection: "row", marginBottom: 15, justifyContent: 'center' }}>
      {[1, 2, 3, 4, 5].map((num) => (
        <TouchableOpacity key={num} onPress={() => onChange(num)}>
          <MaterialIcons
            name={num <= value ? "star" : "star-border"}
            size={40}
            color="#ffbb00"
            style={{ marginRight: 3 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function Adicionar() {

  const navigation = useNavigation();
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [genero, setGenero] = useState("");
  const [nota, setNota] = useState(0);
  const [detalhes, setDetalhes] = useState("");

  useEffect(() => {
    initDB().catch(err => console.log("Erro initDB:", err));
  }, []);

  async function salvarLivro() {
    if (!titulo.trim()) {
      alert("O título é obrigatório!");
      return;
    }

    try {
      // Ordem: titulo, autor, genero, nota, detalhes
      await adicionarLivro(titulo, autor, genero, nota, detalhes);

      setTitulo("");
      setAutor("");
      setGenero("");
      setNota(0);
      setDetalhes("");

      alert("Livro adicionado!");

      navigation.navigate("Meus Livros");

    } catch (err) {
      console.log("Erro ao salvar:", err);
      alert("Erro ao salvar no banco!");
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto"/>

      <View style={styles.card}>
        <Text style={styles.titulo}>Adicionar avaliação</Text>
        
        <Text style={styles.infoCard}>Título</Text>
        <TextInput style={styles.input} value={titulo} onChangeText={setTitulo} />

        <Text style={styles.infoCard}>Autor(a)</Text>
        <TextInput style={styles.input} value={autor} onChangeText={setAutor} />

        <Text style={styles.infoCard}>Gênero</Text>
        <TextInput style={styles.input} value={genero} onChangeText={setGenero} />

        <Text style={styles.infoCard}>Detalhes</Text>
        <TextInput style={styles.input} value={detalhes} onChangeText={setDetalhes} /> 

        <StarInput value={nota} onChange={setNota} />

        <TouchableOpacity style={styles.btnAdd} onPress={salvarLivro}>
          <Text style={styles.btnText}>Adicionar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#665341ff',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 23,
    color: '#35200dff',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 10,
    padding: 10,
    marginTop: 40,
  },

  btnAdd: {
    backgroundColor: '#35200dff',
    borderRadius: 10,
    padding: 10,
    width: '100%',
  },

  btnText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#fff',
  },

  infoCard: {
    fontSize: 16,
    color: '#35200dff',
    marginBottom: 5,
  },

  input: {
    borderWidth: 1,
    borderColor: '#916237ff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    color: '#35200dff',
  },

});
