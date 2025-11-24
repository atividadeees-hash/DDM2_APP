import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { listarLivros } from "../config/database";
import { MaterialIcons } from "@expo/vector-icons";

export default function Visualizar() {
  const [livros, setLivros] = useState([]);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const lista = await listarLivros();
      setLivros(lista);
    } catch (err) {
      console.log("Erro ao carregar livros:", err);
    }
  }

  function renderStars(nota) {
    const estrelas = [];
    const n = Number(nota) || 0;

    for (let i = 1; i <= 5; i++) {
      estrelas.push(
        <MaterialIcons
          key={i}
          name={i <= n ? "star" : "star-border"}
          size={32}
          color="#ffbb00"
          style={styles.starIcon}
        />
      );
    }

    return <View style={styles.starsContainer}>{estrelas}</View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Livros avaliados</Text>
      <FlatList
        data={livros}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {renderStars(item.nota)}
            <Text style={styles.tituloCard}>{item.titulo}</Text>
            <View style={styles.divisor} />
            <Text style={styles.infoLabel}>Autor(a): <Text style={styles.infoText}>{item.autor}</Text></Text>
            <Text style={styles.infoLabel}>Gênero: <Text style={styles.infoText}>{item.genero}</Text></Text>
            <Text style={styles.infoLabel}>Detalhes: <Text style={styles.infoText}>{item.detalhes}</Text></Text>
          </View>
        )}
        onRefresh={carregar}
        refreshing={false}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: "#665341ff",
    padding: 10,
  },

  titulo: { 
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 40,
    textAlign: "center"
  },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },

  tituloCard: {
    fontSize: 20, 
    fontWeight: "bold", 
    color: "#35200dff",
    textAlign: "center",
  },

  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 5,
  },

  starIcon: {
    marginHorizontal: 3,
  },

  divisor: {
    width: "100%",
    height: 1.5,
    backgroundColor: "#35200dff",
    marginVertical: 10,
    borderRadius: 10,
  },

  infoLabel: {
    fontSize: 16,
    color: "#35200dff",
    marginTop: 6,
    fontWeight: "bold",
  },

  infoText: {
    fontWeight: "normal",
    color: "#4a3729",
  },

});
