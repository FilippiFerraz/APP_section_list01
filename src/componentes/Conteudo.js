import React from 'react';
import { View, Text, SectionList, TouchableOpacity, Alert, Platform } from 'react-native';
import dados_Itens from '../dados/itens.json';
import estilos1 from '../styleSheet/estilos1';

function mostrarDetalhes(item) {
  const mensagem =
    `Material: ${item.material}\n` +
    `Peso: ${item.peso}\n` +
    `Raridade: ${item.raridade}`;

  if (Platform.OS === 'web') {
    alert(item.nome + '\n\n' + mensagem);
  } else {
    Alert.alert(item.nome, mensagem);
  }
}

function getBadgeStyle(raridade) {
  if (raridade === 'Raro') return estilos1.badgeRaro;
  if (raridade === 'Incomum') return estilos1.badgeIncomum;
  return estilos1.badgeComum;
}

function mostraItem({ item }) {
  return (
    <TouchableOpacity
      style={estilos1.item}
      onPress={() => mostrarDetalhes(item)}
      activeOpacity={0.7}
    >
      <Text style={estilos1.itemTexto}>{item.nome}</Text>
      <Text style={getBadgeStyle(item.raridade)}>{item.raridade}</Text>
    </TouchableOpacity>
  );
}

function mostraCabecalhoLista({ section }) {
  return (
    <View style={estilos1.sectionHeader}>
      <Text style={estilos1.sectionHeaderTexto}>{section.title}</Text>
    </View>
  );
}

function extrairId(item) {
  return item.id;
}

export default function Conteudo() {
  return (
    <SectionList
      sections={dados_Itens}
      keyExtractor={extrairId}
      renderItem={mostraItem}
      renderSectionHeader={mostraCabecalhoLista}
    />
  );
}