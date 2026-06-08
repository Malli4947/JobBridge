import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {rHeight, rWidth} from '../Themes/pixalSizes';
import apiConfig from './API/Apiconfig';

const Login = ({route}) => {
  const {selectedRole} = route.params || {};
  const navigation = useNavigation();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${apiConfig.BASE_URL}auth/send-otp`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({mobile: phoneNumber, role: selectedRole}),
      });

      const data = await response.json();
      console.log('send-otp response:', data);

      if (data?.success === true) {
        navigation.navigate('Otp', {
          phoneNumber,
          selectedRole,
        });
      } else {
        Alert.alert('Error', data?.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.log('send-otp error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#0F172A', '#2563EB', '#F97316']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.wrapper}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        {/* Logo */}
        <View style={styles.logoBox}>
          <Image
            source={require('../assets/Images/log.png')}
            style={styles.logo}
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>
          {selectedRole === 'USER' ? 'User Login' : 'Employee Login'}
        </Text>

        <Text style={styles.subtitle}>
          Enter your mobile number to receive a secure OTP
        </Text>

        {/* Input Card */}
        <View style={styles.inputCard}>
          <Text style={styles.label}>Mobile Number</Text>

          <View style={styles.phoneRow}>
            <View style={styles.countryBox}>
              <Icon name="call-outline" size={18} color="#444" />
              <Text style={styles.countryCode}> +91</Text>
            </View>

            <TextInput
              placeholder="Enter your mobile number"
              placeholderTextColor="#6B7280"
              keyboardType="number-pad"
              maxLength={10}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              style={styles.input}
            />
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            🔐 Secure login with OTP verification
          </Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={[
            styles.button,
            (phoneNumber.length !== 10 || loading) && {opacity: 0.5},
          ]}
          disabled={phoneNumber.length !== 10 || loading}
          onPress={handleVerify}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Send OTP</Text>
          )}
        </TouchableOpacity>

        <View style={styles.registerBox} />
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: rWidth(24),
  },
  wrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  backBtn: {
    position: 'absolute',
    top: 40,
    left: 0,
  },
  logoBox: {
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 25,
    marginBottom: 30,
  },
  logo: {
    width: 70,
    height: 70,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#E2E8F0',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 35,
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
  },
  label: {
    color: '#555',
    marginBottom: 10,
    fontWeight: '600',
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
  },
  countryCode: {
    fontWeight: '600',
    color: '#333',
  },
  input: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 45,
    color: '#111',
  },
  infoBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 15,
    borderRadius: 16,
    marginTop: 25,
  },
  infoText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 13,
  },
  button: {
    backgroundColor: '#F97316',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 16,
  },
  registerBox: {
    alignItems: 'center',
    marginTop: 30,
  },
});
