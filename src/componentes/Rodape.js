import React from 'react';
import { View, Text } from 'react-native';
import estilos1 from '../styleSheet/estilos1';

export default function Rodape() {
  return (
    <View style={estilos1.rodape}>
      <Text style={estilos1.rodapeTexto}>CODE JOURNEY — Todos os direitos reservados</Text>
    </View>
  );
}