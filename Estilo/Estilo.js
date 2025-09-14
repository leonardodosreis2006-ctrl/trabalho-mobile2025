import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#E3F2FD', 
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#01579B',
  },
  input: {
    borderWidth: 1,
    borderColor: '#81D4FA',
    padding: 10,
    marginVertical: 10,
    width: '80%',
    borderRadius: 8,
    backgroundColor: '#FFF'
  },
  botao: {
    backgroundColor: '#0288D1',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00796B'
  },
});
