import {View, Text, Image, SafeAreaView, StyleSheet, Pressable} from 'react-native';
import { Feather } from '@expo/vector-icons';
const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Pressable style={styles.backBtn}>
          <Feather name="arrow-right" size={24} color={'mediumaquamarine'}></Feather>
        </Pressable>


        <View style={styles.cardName}>
          <View>
            <Image
              style={styles.avatar}
              source={{
                uri: 'https://i.postimg.cc/tgPbKZZM/i.webp',
              }}
            />
          </View>
           <View style={styles.cardNameText}>
            <Text style={styles.name}>Дарья</Text>
            <Text style={styles.title}>Дизайнер постеров</Text>
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.bio}>
            Работает 3 года в сфере дизайна.
            Изучает и рассказывает о
            популярных и стильных рекламах в виде постеров.
          </Text>
        </View>
        <View style={styles.skills}>
          <Text style={styles.skill}>UI/UX</Text>
          <Text style={styles.skill}>React</Text>
          <Text style={styles.skill}>Photoshop</Text>
        </View>
        <View>
          <Pressable style={styles.buttonBox}>
            <Text style={styles.button}>Projects</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    margin: 20,
  },
  backBtn: {
    position: 'absolute',
    top: '12%',
    left: '100%',
  },
  cardName: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  skills: {
    flexDirection: 'row',
    gap: 20,
    flexWrap: 'wrap',
    marginTop: 15,
  },
  skill: {
    backgroundColor: 'purple',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: 'white',
  },
  buttonBox: {
    backgroundColor: 'black',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 20,
  },
  button: {
    color: 'white',
    fontWeight: 600,
  },
});
export default App;