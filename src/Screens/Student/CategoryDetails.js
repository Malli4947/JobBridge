import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {SafeAreaView} from 'react-native-safe-area-context';

const employees = {
  'Software Development': [
    {
      id: 'sd1',
      name: 'Rahul Sharma',
      role: 'Frontend Developer',
      company: 'Google',
      location: 'Hyderabad',
      experience: '3 yrs',
      skills: ['React', 'JavaScript', 'HTML'],
      logo: 'https://logo.clearbit.com/google.com',
      avatar: 'https://i.pravatar.cc/150?img=11',
    },
    {
      id: 'sd2',
      name: 'Priya Menon',
      role: 'Backend Developer',
      company: 'Amazon',
      location: 'Bangalore',
      experience: '4 yrs',
      skills: ['Node.js', 'MongoDB', 'Express'],
      logo: 'https://logo.clearbit.com/amazon.com',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
  ],

  'Mobile Development': [
    {
      id: 'mb1',
      name: 'Arjun Patel',
      role: 'React Native Developer',
      company: 'Swiggy',
      location: 'Bangalore',
      experience: '3 yrs',
      skills: ['React Native', 'Redux', 'Firebase'],
      logo: 'https://logo.clearbit.com/swiggy.com',
      avatar: 'https://i.pravatar.cc/150?img=15',
    },
  ],
  'UI / UX Design': [
    {
      id: 'ux1',
      name: 'Meera Pillai',
      role: 'Product Designer',
      company: 'Figma',
      location: 'Remote',
      experience: '3 yrs',
      skills: ['Figma', 'User Research', 'Wireframing'],
      logo: 'https://logo.clearbit.com/figma.com',
      avatar: 'https://i.pravatar.cc/150?img=32',
    },
  ],

  'Data Science': [
    {
      id: 'ds1',
      name: 'Nikhil Verma',
      role: 'Data Scientist',
      company: 'Microsoft',
      location: 'Bangalore',
      experience: '4 yrs',
      skills: ['Python', 'ML', 'Pandas'],
      logo: 'https://logo.clearbit.com/microsoft.com',
      avatar: 'https://i.pravatar.cc/150?img=20',
    },
  ],

  'Artificial Intelligence': [
    {
      id: 'ai1',
      name: 'Rohit Nair',
      role: 'AI Engineer',
      company: 'OpenAI',
      location: 'Remote',
      experience: '5 yrs',
      skills: ['Deep Learning', 'NLP'],
      logo: 'https://logo.clearbit.com/openai.com',
      avatar: 'https://i.pravatar.cc/150?img=8',
    },
  ],

  DevOps: [
    {
      id: 'dv1',
      name: 'Karthik Rao',
      role: 'DevOps Engineer',
      company: 'Atlassian',
      location: 'Pune',
      experience: '4 yrs',
      skills: ['Docker', 'Kubernetes', 'AWS'],
      logo: 'https://logo.clearbit.com/atlassian.com',
      avatar: 'https://i.pravatar.cc/150?img=9',
    },
  ],
};

const CategoryDetails = ({route, navigation}) => {
  const {category} = route.params;
  const {categoryName} = route.params;

  const [search, setSearch] = useState('');

  const employeesList = employees[category] || [];

  const filteredEmployees = useMemo(() => {
    if (!search.trim()) return employeesList;

    const q = search.toLowerCase();

    return employeesList.filter(
      e =>
        e.name.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.company.toLowerCase().includes(q),
    );
  }, [search]);

  const handleConnect = () => {
    const requestData = {
      studentId: 'student_101',
      // employeeId:employee.id,
      status: 'pending',
    };

    console.log('Connection request', requestData);

    Alert.alert('Success', 'Connection request sent');
  };

  const renderEmployee = ({item}) => {
    return (
      <View style={styles.card}>
        <Image source={{uri: item.avatar}} style={styles.avatar} />

        <View style={{flex: 1}}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.role}>{item.role}</Text>
          <Text style={styles.company}>{item.company}</Text>

          <View style={styles.tagsRow}>
            <View style={styles.tag}>
              <Icon name="location-outline" size={12} color="#64748B" />
              <Text style={styles.tagText}>{item.location}</Text>
            </View>

            <View style={styles.tag}>
              <Icon name="briefcase-outline" size={12} color="#64748B" />
              <Text style={styles.tagText}>{item.experience}</Text>
            </View>
          </View>

          <View style={styles.skillsRow}>
            {item.skills.map((skill, i) => (
              <View key={i} style={styles.skill}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() =>
                navigation.navigate('EmployeeDetails', {employee: item})
              }>
              <Text style={styles.profileText}>View Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.connectBtn} onPress={handleConnect}>
              <Text style={styles.connectText}>Connect</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={['#0F172A', '#2563EB', '#F97316']}
        style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {categoryName || 'Employees List'}
        </Text>
      </LinearGradient>

      <View style={styles.searchBox}>
        <Icon name="search-outline" size={20} color="#94A3B8" />

        <TextInput
          placeholder="Search employees..."
          placeholderTextColor={'#070707'}
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredEmployees}
        keyExtractor={item => item.id}
        renderItem={renderEmployee}
        contentContainerStyle={{padding: 16}}
        ListEmptyComponent={
          <View style={{alignItems: 'center', marginTop: 80}}>
            <Icon name="search-outline" size={50} color="#94A3B8" />
            <Text
              style={{
                marginTop: 10,
                fontSize: 16,
                color: '#070707',
                fontWeight: '600',
              }}>
              No data found
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default CategoryDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 10,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  searchInput: {
    flex: 1,
    height: 45,
    marginLeft: 8,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },

  name: {
    fontWeight: '700',
    fontSize: 15,
    color: '#2563EB',
  },

  role: {
    color: '#070707',
    fontSize: 13,
    fontWeight: 'bold',
  },

  company: {
    color: '#010101',
    fontSize: 13,
    fontWeight: 'bold',
  },

  tagsRow: {
    flexDirection: 'row',
    marginTop: 6,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },

  tagText: {
    fontSize: 11,
    marginLeft: 3,
    color: '#070707',
  },

  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },

  skill: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 6,
    marginTop: 4,
  },

  skillText: {
    fontSize: 11,
    color: '#6366F1',
    fontWeight: '500',
  },
  btnRow: {
    flexDirection: 'row',
    marginTop: 10,
  },

  profileBtn: {
    borderWidth: 1,
    borderColor: '#2563EB',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 8,
  },

  profileText: {color: '#2563EB', fontSize: 12, fontWeight: '600'},

  connectBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  connectText: {color: '#fff', fontSize: 12, fontWeight: '600'},
});
