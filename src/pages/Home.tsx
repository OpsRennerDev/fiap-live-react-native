import { useState } from "react";
import { View, Text, StyleSheet } from "react-native"

export default function Home (){
    const [pessoa, setPessoa] = useState<{nome: string, idade: number}>({nome: 'Roberth', idade: 25})

    return(
        <View style={styles.container}>
            <Text style={styles.nome}>Roberth Renner</Text>

            <Text style={styles.turma}>
                Curso: Desenvolvimento Mobile
            </Text>

            <Text style={styles.frase}>
                "Pequenos passos todos os dias levam a grandes conquistas."
            </Text>

            <Text style={styles.emoji}>
                🚀💻
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e293b",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  nome: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#38bdf8",
    marginBottom: 20,
  },

  turma: {
    fontSize: 20,
    color: "#f1f5f9",
    marginBottom: 10,
  },

  frase: {
    fontSize: 16,
    color: "#cbd5f5",
    textAlign: "center",
    marginBottom: 20,
  },

  emoji: {
    fontSize: 40,
  },
});