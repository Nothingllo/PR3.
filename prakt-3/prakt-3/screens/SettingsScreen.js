import {
  View,
  Text,
  StyleSheet
} from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';

const SettingsScreen = ({ navigation }) => {

  return (
    <View style={styles.container}> 
      <View style={styles.card}> 
        <Text style={styles.textStyle}>Настраивать, в принципе, нечего, мы же ничего не расстраивали</Text> 
      </View> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    margin: 20,
  },
  textStyle: {
    textAlign: 'center',
  },
});

export default SettingsScreen;
