import React from 'react';
import { View } from 'react-native';
import estilos1 from './src/styleSheet/estilos1';
import Cabecalho from './src/componentes/Cabecalho';
import Conteudo from './src/componentes/Conteudo';
import Rodape from './src/componentes/Rodape';

export default function App() {
  return (
    <View style={estilos1.fundo}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}