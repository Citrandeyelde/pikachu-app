import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView>
    <View style={styles.container}>
      <Text style={styles.titulo}>Eddy Adrian</Text>
      <Text style={styles.parrafo}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore fugiat optio, aliquam eum error qui ut itaque sint nihil veniam, molestias dolores enim dicta ab dolor assumenda! Sit, aliquid quo.</Text>
      <TouchableOpacity style={styles.boton}>
        <Text style={{color:'white',textAlign:'center'}}>Click Aqui</Text>
      </TouchableOpacity>
      <Text style={styles.parrafo}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur officia nostrum praesentium, veritatis rerum suscipit eaque? Quidem, vero! Vero ex quasi quam soluta hic quod animi deserunt quo repellat nobis.</Text>
      <Text style={{textAlign:'center'}}>
        < Image source={require('../pikachu-app/assets/image.png')} style={{width:250,height:250}}/>        
      </Text>
      <Text style={styles.foot}>Creado por adrian rojas</Text>
      <StatusBar style='auto'/>
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'yellow',
    padding:20
  },
  titulo:{
    fontSize:24,
    color:'blue',
    textAlign:"center",
    marginBottom:20
  },
  parrafo:{
    fontSize:14,
    lineHeight:24
  },
  boton:{
    backgroundColor:'black',
    padding:10,
    textAlign:'center',
    marginTop:20,
    marginBottom:20
  },
  foot:{
    fontWeight:'bold',
    textAlign:'center'
  }
});
