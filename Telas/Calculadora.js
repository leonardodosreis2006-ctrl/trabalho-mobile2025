import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import estilos from '../Estilo/Estilo';
import Botao from '../Componente/Botão';

export default function Calculadora() {
  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [resultado, setResultado] = useState(null);

  const validar = () => valor1 !== '' && valor2 !== '';

  const somar = () => {
    if (!validar()) return setResultado('Preencha os dois valores');
    const res = parseFloat(valor1) + parseFloat(valor2);
    setResultado(isNaN(res) ? 'Valores inválidos' : res);
  };

  const subtrair = () => {
    if (!validar()) return setResultado('Preencha os dois valores');
    const res = parseFloat(valor1) - parseFloat(valor2);
    setResultado(isNaN(res) ? 'Valores inválidos' : res);
  };

  const multiplicar = () => {
    if (!validar()) return setResultado('Preencha os dois valores');
    const res = parseFloat(valor1) * parseFloat(valor2);
    setResultado(isNaN(res) ? 'Valores inválidos' : res);
  };

  const dividir = () => {
    if (!validar()) return setResultado('Preencha os dois valores');
    if (parseFloat(valor2) === 0) return setResultado('Não é possível dividir por zero');
    const res = parseFloat(valor1) / parseFloat(valor2);
    setResultado(isNaN(res) ? 'Valores inválidos' : res);
  };

  // Função para formatar o resultado (sem .00 se for inteiro)
  const formatarResultado = (valor) => {
    if (typeof valor !== 'number') return valor;
    return Number.isInteger(valor) ? valor : valor.toFixed(2);
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Calculadora</Text>

      <TextInput
        style={estilos.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={valor1}
        onChangeText={setValor1}
      />
      <TextInput
        style={estilos.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={valor2}
        onChangeText={setValor2}
      />

      {/* Linha 1: Somar e Subtrair */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 15, width: '80%', alignSelf: 'center' }}>
        <Botao titulo="Somar" aoPressionar={somar} />
        <Botao titulo="Subtrair" aoPressionar={subtrair} />
      </View>

      {/* Linha 2: Multiplicar e Dividir */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 15, width: '80%', alignSelf: 'center' }}>
        <Botao titulo="Multiplicar" aoPressionar={multiplicar} />
        <Botao titulo="Dividir" aoPressionar={dividir} />
      </View>

      {resultado !== null && (
        <Text style={estilos.resultado}>Resultado: {formatarResultado(resultado)}</Text>
      )}
    </View>
  );
}
