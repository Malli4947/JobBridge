import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  RefreshControl,
} from 'react-native';

const Testing = () => {
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
      );

      const json = await response.json();
      const filteredData = json.filter(item => item.userId !== 1);
      setData(filteredData);
    } catch (err) {
      setError('Something went wrong');
      console.log('API Error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // 🔹 First Load
  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔹 Pull To Refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  // 🔹 Render Each Item
  const renderItem = ({item}) => (
    <View style={styles.card}>
      <Text style={styles.id}>Post ID: {item.id}</Text>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.body}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#D3178A" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{color: 'red'}}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <Text style={styles.header}>Posts List ({data.length})</Text>
        }
        contentContainerStyle={{paddingBottom: 40}}
      /> */}
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListHeaderComponent={<Text style={styles.header}>Posts List</Text>}
        ListEmptyComponent={
          <View>
            <Text no data found>
              {' '}
              No Data Found
            </Text>
          </View>
        }
        contentContainerStyle={{padding: 12}}
      />
    </SafeAreaView>
  );
};

export default Testing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#070770',
  },
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  id: {
    fontSize: 12,
    color: '#070707',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'capitalize',
    color: '#070707',
  },
  body: {
    fontSize: 14,
    color: '#555',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
