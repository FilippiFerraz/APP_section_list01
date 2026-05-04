import { StyleSheet } from 'react-native';

const estilos1 = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#1c1a14',
  },
  cabecalho: {
    backgroundColor: '#2e2416',
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#a07830',
  },
  cabTexto: {
    color: '#f0c050',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  cabSubTexto: {
    color: '#a89060',
    fontSize: 12,
    marginTop: 2,
    letterSpacing: 1,
  },
  sectionHeader: {
    backgroundColor: '#2a2010',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#a07830',
    borderBottomWidth: 0.5,
    borderBottomColor: '#3a3020',
  },
  sectionHeaderTexto: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#d4a840',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  item: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#211e14',
    borderBottomWidth: 0.5,
    borderBottomColor: '#3a3020',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemTexto: {
    fontSize: 15,
    color: '#e8dfc0',
  },
  badgeComum: {
    fontSize: 10,
    color: '#a8a890',
    backgroundColor: '#2e2c1e',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeIncomum: {
    fontSize: 10,
    color: '#50b840',
    backgroundColor: '#1a2e1a',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeRaro: {
    fontSize: 10,
    color: '#6080e0',
    backgroundColor: '#1a1e30',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  rodape: {
    backgroundColor: '#2e2416',
    padding: 10,
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: '#a07830',
  },
  rodapeTexto: {
    color: '#806840',
    fontSize: 11,
    letterSpacing: 1,
  },
});

export default estilos1;