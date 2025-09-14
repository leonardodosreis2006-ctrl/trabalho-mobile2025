import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import estilos from '../Estilo/Estilo';

export default function Inicial({ navigation }) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Tela Inicial</Text>
      <TouchableOpacity
        style={estilos.botao}
        onPress={() => navigation.navigate('Calculadora')}
      >
        <Text style={estilos.textoBotao}>Ir para Calculadora</Text>
      </TouchableOpacity>
    </View>
  );
}
