import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  Button, 
  TextInput 
} from 'react-native';

export default function App() {
  function csinal() {
    console.log('megy...')
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Fejrész</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.bodyText}>Törzs</Text>
        <View style={{width: '90%'}}>
          <Text>Alap</Text>
          <TextInput 
            style={styles.input}
          />
        </View>
        <Button
          title="Mehet"
          onPress={csinal}
        />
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
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  bodyText: {
    color: 'white',
    fontSize: 22,
  },
  input: {
    backgroundColor: 'white',
    height: 30,
    fontSize: 24,
    marginBottom: 3,
  },
});
