import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [estatura, setEstatura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState('...');
  const [diag, setDiag] = useState('...');

  const calcularIMC = () => {
    const estaturaM = parseFloat(estatura) / 100;
    const imc = parseFloat(peso) / (estaturaM * estaturaM);
    setResultado("Tu IMC es: " + imc.toFixed(2));

    if (imc < 18.5) {
      setDiag("Peso inferior al normal");
    } else if (imc >= 18.5 && imc < 25) {
      setDiag("Peso normal");
    } else if (imc >= 25 && imc < 30) {
      setDiag("Peso superior al normal");
    } else {
      setDiag("Obesidad");
    } 


  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>CALCULADORA IMC</Text>

      <TextInput
        style={styles.caja}
        value={estatura}
        onChangeText={setEstatura}
        placeholder="Ingrese su estatura en cm"
        keyboardType="numeric"
      />

      <TextInput
        style={styles.caja}
        value={peso}
        onChangeText={setPeso}
        placeholder="Ingrese su peso en kg"
        keyboardType="numeric"
      />

      <Button
        title="Obtener resultado"
        onPress={calcularIMC}
      />

      <Text style={styles.texto}>{resultado}</Text>
      <Text style={styles.texto}>{diag}</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingHorizontal: 10
  },

  caja: {
    borderColor: 'gray',
    borderWidth: 1,
    paddingTop: 5,
    paddingHorizontal: 10,
    marginBottom: 10
  },

  titulo: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
    color: 'purple',
    alignSelf: 'center'
  },

  texto: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: 'bold',
    color: 'purple',
    alignSelf: 'center'
  }
});