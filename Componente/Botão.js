import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import estilos from '../Estilo/Estilo';

export default function Botao({ titulo, aoPressionar }) {
  return (
    <TouchableOpacity style={estilos.botao} onPress={aoPressionar}>
      <Text style={estilos.textoBotao}>{titulo}</Text>
    </TouchableOpacity>
  );
}
