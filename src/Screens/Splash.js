import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Splash = () => {
  const navigation = useNavigation();
  const [checking, setChecking] = useState(true);

  // ── Check stored token on mount ───────────────────────────────────────────
  useEffect(() => {
    const checkToken = async () => {
      try {
        const userToken = await AsyncStorage.getItem('userToken');
        const userRole = await AsyncStorage.getItem('userRole');

        if (userToken && userRole) {
          // Token exists — go straight to MainTabs
          navigation.reset({
            index: 0,
            routes: [{name: 'MainTabs', params: {selectedRole: userRole}}],
          });
          return;
        }
      } catch (e) {
        console.log('Token check error:', e);
      } finally {
        setChecking(false);
      }
    };

    checkToken();
  }, []);

  const handleLogin = role => {
    navigation.navigate('Login', {selectedRole: role});
  };

  // ── Show spinner while checking token ─────────────────────────────────────
  if (checking) {
    return (
      <LinearGradient
        colors={['#0F172A', '#2563EB', '#F97316']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />
        <ActivityIndicator size="large" color="#fff" />
      </LinearGradient>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={['#0F172A', '#2563EB', '#F97316']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        {/* Logo */}
        <View style={styles.logoBox}>
          <Image
            source={require('../assets/Images/log.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* App Name */}
        <Text style={styles.title}>Job Bridge</Text>

        {/* Tagline */}
        <Text style={styles.subtitle}>
          Your network is your strength. Connect and grow your career.
        </Text>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.studentButton}
            onPress={() => handleLogin('USER')}>
            <Text style={styles.studentText}>🎓 Login as User</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.employeeButton}
            onPress={() => handleLogin('JOB_PERSON')}>
            <Text style={styles.employeeText}>💼 Login as Employee</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          Grow your network. Discover opportunities. Advance your career.
        </Text>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {flex: 1},
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logoBox: {
    backgroundColor: '#fff',
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  logo: {width: 90, height: 90},
  title: {fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 10},
  subtitle: {
    fontSize: 15,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: 'bold',
  },
  buttonContainer: {width: '100%'},
  studentButton: {
    backgroundColor: '#F97316',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  studentText: {color: '#fff', fontSize: 16, fontWeight: '600'},
  employeeButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  employeeText: {color: '#2563EB', fontSize: 16, fontWeight: '600'},
  footer: {
    position: 'absolute',
    bottom: 40,
    color: '#FFF',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
