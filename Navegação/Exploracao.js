import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Inicial from '../Telas/Inicial';
import Calculadora from '../Telas/Calculadora';

const Pilha = createNativeStackNavigator();

export default function Navegacao() {
  return (
    <Pilha.Navigator>
      <Pilha.Screen name="Inicial" component={Inicial} />
      <Pilha.Screen name="Calculadora" component={Calculadora} />
    </Pilha.Navigator>
  );
}
