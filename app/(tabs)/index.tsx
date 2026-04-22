import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [isCelsiusToFahrenheit, setIsCelsiusToFahrenheit] = useState(true);

  // Função dedicada para calcular o resultado, facilitando o reaproveitamento
  const calculateResult = (value: string, toFahrenheit: boolean) => {
    if (value === '' || value === '-') return '';
    const numericValue = parseFloat(value);
    if (isNaN(numericValue)) return '';

    if (toFahrenheit) {
      return ((numericValue * 9) / 5 + 32).toFixed(2).toString();
    } else {
      return (((numericValue - 32) * 5) / 9).toFixed(2).toString();
    }
  };

  // O resultado é calculado em tempo real
  const resultValue = calculateResult(inputValue, isCelsiusToFahrenheit);

  // Função para lidar com a digitação do usuário
  const handleInputChange = (text: string) => {
    const formattedText = text.replace(/[^0-9.-]/g, '');
    setInputValue(formattedText);
  };

  // Função para inverter as escalas
  const toggleConversion = () => {
    // Pega o resultado atual e coloca na caixa de digitação
    setInputValue(resultValue);
    // Inverte o modo de conversão
    setIsCelsiusToFahrenheit(!isCelsiusToFahrenheit);
  };

  const inputLabel = isCelsiusToFahrenheit ? 'Temperatura em Celsius (°C):' : 'Temperatura em Fahrenheit (°F):';
  const outputLabel = isCelsiusToFahrenheit ? 'Resultado em Fahrenheit (°F):' : 'Resultado em Celsius (°C):';

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Conversor de Temperaturas</Text>
        <Text style={styles.subtitle}>
          {isCelsiusToFahrenheit ? 'Celsius para Fahrenheit' : 'Fahrenheit para Celsius'}
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>{inputLabel}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={inputValue}
            onChangeText={handleInputChange}
            placeholder="Digite o valor aqui..."
            placeholderTextColor="#aaa"
          />
        </View>

        <TouchableOpacity style={styles.swapButton} onPress={toggleConversion}>
          <Text style={styles.swapButtonText}>⇅ Inverter Escalas</Text>
        </TouchableOpacity>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>{outputLabel}</Text>
          <TextInput
            style={[styles.input, styles.readOnlyInput]}
            value={resultValue}
            editable={false}
            placeholder="O resultado aparecerá aqui"
            placeholderTextColor="#aaa"
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    width: '100%',
    maxWidth: 400,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#006064',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#00ACC1',
    textAlign: 'center',
    marginBottom: 25,
    fontWeight: '600',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#B2EBF2',
    backgroundColor: '#F5FCFF',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    color: '#000',
  },
  readOnlyInput: {
    backgroundColor: '#EFEFEF',
    borderColor: '#CCC',
    color: '#555',
  },
  swapButton: {
    backgroundColor: '#00ACC1',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  swapButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});