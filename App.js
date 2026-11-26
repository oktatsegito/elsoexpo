import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Button, 
  TextInput 
} from 'react-native';

export default function App() {
  const [base, setBase] = React.useState('')
  const [height, setHeight] = React.useState('')
  const [area, setArea] = React.useState('')

  function startCalc() {
    const result = Number(base) * Number(height) / 2;
    setArea(String(result))
  }


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Háromszög</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.bodyText}>Háromszög területe</Text>
        <View style={{width: '90%'}}>
          <Text>Alap</Text>
          <TextInput 
            style={styles.input}
            onChangeText={text => setBase(text)}
            keyboardType="numeric"
            placeholder='alap'
          />
        </View>
        <View style={{width: '90%'}}>
          <Text>Magasság</Text>
          <TextInput 
            style={styles.input}
            onChangeText={text => setHeight(text)}
            keyboardType="numeric"
            placeholder='magasság'            
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Mehet"
            onPress={startCalc}
            style={{width: '100%',}}
          />
        </View>
        <View style={{width: '90%'}}>
          <Text>Terület</Text>
          <TextInput 
            style={styles.input}
            value={area}
            editable={false}
          />
        </View>        
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  header: {
    marginTop: 36,
    backgroundColor: 'lightgreen',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
    width: '100%',
  },
  headerText: {
    fontSize: 22,
  },
  body: {
    flex: 1,
    justifyContent: 'flex-stat',
    backgroundColor: 'green',
    // justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  bodyText: {
    color: 'white',
    fontSize: 22,
  },
  input: {
    backgroundColor: 'white',
    height: 50,
    fontSize: 24,
    // padding: 15,
    marginBottom: 3,
  },
  buttonWrapper: {
    width: '90%',
    marginTop: 20,
    marginBottom: 20,
  }
});
