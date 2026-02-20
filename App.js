import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.retangulo]} >
        <Feather name="menu" size={24} color="black" />

        <Text style={styles.textoPequeno} >Minha conta</Text>

        <Feather name="user" size={24} color="black" />
      </View>

      <StatusBar style="auto" />
    
    </View>

  );
}

  const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffe2e2',
    marginTop: 50,
  },

   retangulo: {
    width: 400,
    height:90,
    borderRadius: 8,
    backgroundColor: '#ff9cba', 
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: '10', 
  },

    textoPequeno: {
    color: 'Black',
    fontSize: 20,
    fontWeight: 'bold',
  },

});



