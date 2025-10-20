import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, Pressable } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [tempType, setTempType] = useState('');
  const [tempType1, setTempType1] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');

  const convertTemperature = () => {
    const value = parseFloat(inputValue);

    if (isNaN(value)) {
      setResult('Digite um número válido!');
      return;
    }

    if (tempType === '' || tempType1 === '' || tempType === '---' || tempType1 === '---') {
      setResult('Selecione as unidades!');
      return;
    }

    if (tempType === tempType1) {
      setResult(`${value.toFixed(2)} °${tempType}`);
      return;
    }

    let converted = 0;

    
    if (tempType === 'C' && tempType1 === 'F') {
      converted = value * 9 / 5 + 32;
    } else if (tempType === 'C' && tempType1 === 'K') {
      converted = value + 273.15;
    }

    else if (tempType === 'F' && tempType1 === 'C') {
      converted = (value - 32) * 5 / 9;
    } else if (tempType === 'F' && tempType1 === 'K') {
      converted = (value - 32) * 5 / 9 + 273.15;
    }

    else if (tempType === 'K' && tempType1 === 'C') {
      converted = value - 273.15;
    } else if (tempType === 'K' && tempType1 === 'F') {
      converted = (value - 273.15) * 9 / 5 + 32;
    }

    setResult(`${converted.toFixed(2)} °${tempType1}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Conversor de temperatura</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite o valor"
        value={inputValue}
        onChangeText={setInputValue}
      />

      <Text style={styles.titulo}>Converter de:</Text>
      <Picker
        style={styles.selecao}
        selectedValue={tempType}
        onValueChange={(itemValue) => setTempType(itemValue)}>
        <Picker.Item label="Selecionar" value="---" />
        <Picker.Item label="Celsius" value="C" />
        <Picker.Item label="Fahrenheit" value="F" />
        <Picker.Item label="Kelvin" value="K" />
      </Picker>

      <Text style={styles.titulo}>Para:</Text>
      <Picker
        style={styles.selecao}
        selectedValue={tempType1}
        onValueChange={(itemValue) => setTempType1(itemValue)}>
        <Picker.Item label="Selecionar" value="---" />
        <Picker.Item label="Celsius" value="C" />
        <Picker.Item label="Fahrenheit" value="F" />
        <Picker.Item label="Kelvin" value="K" />
      </Picker>

      <View style={{ marginTop: 15 }}>
        <Pressable style={styles.btn} onPress={convertTemperature}>
          <Text
            style={{ textAlign: 'center', color: 'white', fontWeight: 'bold' }}>
            Calcular
          </Text>
        </Pressable>
      </View>

      <Text style={styles.resultado}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginTop: 50,
    backgroundColor: '#F5EFE6',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#5B3A29', 
  },
  input: {
    borderWidth: 2,
    borderColor: '#A9746E', 
    width: 300,
    height: 60,
    fontSize: 28,
    marginTop: 20,
    paddingHorizontal: 10,
    color: '#5B3A29',
    borderRadius: 8,
    backgroundColor: '#FFF6EB', 
  },
  selecao: {
    borderWidth: 2,
    borderColor: '#A9746E',
    width: 300,
    height: 60,
    fontSize: 18,
    marginTop: 10,
    borderRadius: 8,
    color: '#5B3A29',
    backgroundColor: '#FFF6EB',
  },
  btn: {
    width: 300,
    padding: 12,
    backgroundColor: '#7B4F36', 
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A9746E',
  },
  btnText: {
    textAlign: 'center',
    color: '#F5EFE6', 
    fontWeight: 'bold',
    fontSize: 20,
  },
  resultado: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 30,
    color: '#5B3A29',
  },
});
