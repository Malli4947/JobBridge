import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {rHeight, rWidth} from '../Themes/pixalSizes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from './API/Apiconfig';

const Otp = ({route}) => {
  const navigation = useNavigation();
  const phoneNumber = route?.params?.phoneNumber || '';
  const selectedRole = route?.params?.selectedRole || '';
  console.log('selectedRolee', selectedRole);

  const otpInputRef = useRef(null);

  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(30);
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const resendOtp = async () => {
    try {
      setTimer(30);
      setOtp('');
      await fetch(`${apiConfig.BASE_URL}auth/send-otp`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({mobile: phoneNumber, role: selectedRole}),
      });
    } catch (e) {
      console.log('resend error:', e);
    }
  };

  // ── Role-based navigation after successful OTP ────────────────────────────
  const navigateAfterLogin = ({
    role,
    isProfileComplete,
    userId,
    mobile,
    token,
  }) => {
    if (role === 'USER') {
      if (isProfileComplete) {
        // Profile done → Student Home
        navigation.reset({
          index: 0,
          routes: [{name: 'MainTabs', params: {selectedRole: role}}],
        });
      } else {
        // Profile incomplete → Student ProfileEdit
        navigation.navigate('ProfileEdit', {
          selectedRole: role,
          userId,
          mobile,
          token,
        });
      }
      return;
    }

    if (role === 'JOB_PERSON') {
      if (isProfileComplete) {
        // Profile done → Employee Home
        navigation.reset({
          index: 0,
          routes: [{name: 'MainTabs', params: {selectedRole: role}}],
        });
      } else {
        // Profile incomplete → Employee ProfileEdit
        navigation.navigate('EmployeeProfileEdit', {
          selectedRole: role,
          userId,
          mobile,
          token,
        });
      }
      return;
    }

    // Fallback
    navigation.reset({
      index: 0,
      routes: [{name: 'MainTabs', params: {selectedRole: role}}],
    });
  };

  const handleVerify = async () => {
    if (otp.length !== 4) {
      Alert.alert('Invalid OTP', 'Please enter the 4 digit OTP');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${apiConfig.BASE_URL}auth/verify-otp`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          mobile: phoneNumber,
          otp: otp,
          role: selectedRole,
        }),
      });

      const data = await response.json();
      console.log('verify-otp response:', data);

      if (data?.success === true) {
        const {token, role, isProfileComplete, userId, mobile} =
          data?.data || {};

        // Persist auth data
        await AsyncStorage.setItem('userToken', token || '');
        await AsyncStorage.setItem('userRole', role || selectedRole);
        await AsyncStorage.setItem('userId', userId || '');
        await AsyncStorage.setItem('userMobile', mobile || phoneNumber);

        console.log(
          'Login | role:',
          role,
          '| profileComplete:',
          isProfileComplete,
        );

        // Navigate based on role + profile completeness
        navigateAfterLogin({role, isProfileComplete, userId, mobile, token});
      } else {
        Alert.alert('Error', data?.message || 'Invalid OTP. Please try again.');
      }
    } catch (error) {
      console.log('verify-otp error:', error);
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

      <SafeAreaView style={{flex: 1}}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.inner}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          {/* Icon */}
          <View style={styles.iconBox}>
            <Icon name="shield-checkmark-outline" size={38} color="#fff" />
          </View>

          {/* Title */}
          <Text style={styles.title}>OTP Verification</Text>
          <Text style={styles.subtitle}>Enter the 4 digit code sent to</Text>
          <Text style={styles.phoneText}>+91 {phoneNumber}</Text>

          {/* Role badge */}
          <View style={styles.roleBadge}>
            <Icon
              name={
                selectedRole === 'JOB_PERSON'
                  ? 'briefcase-outline'
                  : 'school-outline'
              }
              size={13}
              color="#F97316"
            />
            <Text style={styles.roleText}>
              {selectedRole === 'JOB_PERSON' ? 'Employee Login' : 'User Login'}
            </Text>
          </View>

          {/* Hidden Input */}
          <TextInput
            ref={otpInputRef}
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            maxLength={4}
            style={styles.hiddenInput}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />

          {/* OTP Boxes */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => otpInputRef.current?.focus()}>
            <View style={styles.otpRow}>
              {[0, 1, 2, 3].map(index => {
                const isActive =
                  isFocused &&
                  (index === otp.length || (otp.length === 4 && index === 3));
                return (
                  <View
                    key={index}
                    style={[styles.otpBox, isActive && styles.activeBox]}>
                    <Text style={styles.otpText}>{otp[index] || ''}</Text>
                  </View>
                );
              })}
            </View>
          </TouchableOpacity>

          {/* Resend */}
          <View style={{marginTop: rHeight(30)}}>
            {timer === 0 ? (
              <TouchableOpacity onPress={resendOtp}>
                <Text style={styles.resendText}>Resend OTP</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.timerText}>
                Resend OTP in <Text style={{fontWeight: 'bold'}}>{timer}s</Text>
              </Text>
            )}
          </View>

          {/* Info */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              🔐 Secure verification keeps your account protected
            </Text>
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            style={[
              styles.verifyBtn,
              (otp.length !== 4 || loading) && {opacity: 0.5},
            ]}
            disabled={otp.length !== 4 || loading}
            onPress={handleVerify}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.verifyBtnText}>Verify & Continue</Text>
            )}
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Didn't receive the code? Check SMS or resend OTP
            </Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Otp;

const styles = StyleSheet.create({
  container: {flex: 1},
  inner: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: rWidth(24),
    paddingTop: rHeight(40),
  },
  backBtn: {position: 'absolute', top: 40, left: 20},
  iconBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 25,
    borderRadius: 25,
    marginTop: rHeight(60),
    marginBottom: rHeight(24),
  },
  title: {fontSize: rWidth(28), fontWeight: 'bold', color: '#fff'},
  subtitle: {color: '#E2E8F0', marginTop: rHeight(8)},
  phoneText: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: rHeight(8),
    fontSize: rWidth(16),
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(249,115,22,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: rHeight(10),
    borderWidth: 1,
    borderColor: 'rgba(249,115,22,0.3)',
  },
  roleText: {color: '#F97316', fontSize: rWidth(12), fontWeight: '600'},
  hiddenInput: {position: 'absolute', opacity: 0},
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: rHeight(32),
    gap: 12,
  },
  otpBox: {
    width: 52,
    height: 52,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeBox: {borderWidth: 2, borderColor: '#F97316'},
  otpText: {fontSize: rWidth(22), fontWeight: 'bold', color: '#111'},
  timerText: {color: '#fff'},
  resendText: {color: '#F97316', fontWeight: 'bold'},
  infoBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 16,
    borderRadius: 14,
    marginTop: rHeight(30),
    width: '100%',
  },
  infoText: {color: '#fff', textAlign: 'center'},
  verifyBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 16,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
    marginTop: rHeight(30),
  },
  verifyBtnText: {fontWeight: 'bold', fontSize: rWidth(16), color: '#fff'},
  footer: {marginTop: rHeight(40), alignItems: 'center'},
  footerText: {color: '#FFF', textAlign: 'center', fontSize: rWidth(12)},
});
