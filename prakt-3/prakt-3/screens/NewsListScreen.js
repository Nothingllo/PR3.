import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
  const newsData = [
    {
      id: '1',
      title: 'Собаки попадают в рай',
      content:
        'Собаки после смерти попадают в рай, потому что слишком милые для ада',
      date: '8 мая 2025',
      author: 'Зоология',
    },
    {
      id: '2',
      title: 'Антошка съел картошку',
      content:
        'Антошка, оказывается, может не только копать её, но и есть',
      date: '30 мая 2025',
      author: 'Огородник',
    },
    {
      id: '3',
      title: 'Алгебра лучше геометрии',
      content:
        'В геометрии надо доказывать, что квадрат является квадратом. Алгебра бы так никогда не поступила.',
      date: '8 октября 2024',
      author: 'Математический обозреватель',
    },
    {
      id: '4',
      title: 'В новом году будет 2026 год',
      content:
        'В этом году был 2025 год, в прошлом - 2024 год. Значит, в следующем году будет 2026 год. Всё логично.',
      date: '2 декабря 2024',
      author: 'Гороскопы',
    },
  ];

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() =>
        navigation.navigate('NewsDetail', {
          id: item.id,
          title: item.title,
          content: item.content,
          date: item.date,
          author: item.author,
        })
      }>
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.newsDate}>{item.date}</Text>
        <Text style={styles.newsAuthor}>{item.author}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  newsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  newsContent: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  newsDate: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 2,
  },
  newsAuthor: {
    fontSize: 12,
    color: 'purple',
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },
});

export default NewsListScreen;
