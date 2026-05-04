import React from 'react';
import { View, Text } from 'react-native';
import estilos1 from '../styleSheet/estilos1';

export default function Cabecalho() {
  return (
    <View style={estilos1.cabecalho}>
      <Text style={estilos1.cabTexto}> Arsenal Medieval CODE JOURNEY</Text>
      <Text style={estilos1.cabSubTexto}>Inventário do Cavaleiro do JavaScript</Text>
    </View>
  );
}