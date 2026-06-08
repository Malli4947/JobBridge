import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { rHeight } from '../../Themes/pixalSizes';

const PatientTerms = ({navigation}) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={22} color="#070707" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <Section
          title="Introduction"
          content="These Terms & Conditions govern your use of the Dr.Archivos platform operated by Richie Raffle Biotech Private Limited. By accessing or using our website or mobile application, you agree to be bound by these terms."
        />

        <Section
          title="Eligibility"
          content="You must be at least 18 years old and legally capable of entering into a binding contract under Indian law to use our platform."
        />

        <Section
          title="Services Provided"
          content="Dr.Archivos provides diagnostic services, doctor consultations, practitioner listings, pharmacy services, and other healthcare-related services. Services may change or be updated at our discretion."
        />

        <Section
          title="User Responsibilities"
          content="You agree to use the platform only for lawful purposes. You must not misuse the platform, attempt unauthorized access, upload harmful content, or violate any applicable laws."
        />

        <Section
          title="Account Security"
          content="You are responsible for maintaining the confidentiality of your account credentials. Any activity under your account is your responsibility."
        />

        <Section
          title="Intellectual Property"
          content="All content, trademarks, logos, and materials available on the platform are owned by Dr.Archivos or licensed to us. Unauthorized use, copying, or distribution is strictly prohibited."
        />

        <Section
          title="Limitation of Liability"
          content="The platform is provided 'as is' and 'as available.' Dr.Archivos is not liable for any direct or indirect damages arising from the use of the platform, including service interruptions or third-party actions."
        />

        <Section
          title="Privacy"
          content="Your use of the platform is also governed by our Privacy Policy. By using our services, you consent to the collection and use of your information as described therein."
        />

        <Section
          title="Dispute Resolution"
          content="These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Hyderabad, Telangana, and may be resolved through arbitration as per Indian law."
        />

        <Section
          title="Modifications"
          content="Dr.Archivos reserves the right to modify these Terms at any time. Continued use of the platform after changes constitutes acceptance of the updated terms."
        />

        <Section
          title="Contact Us"
          content="For any questions regarding these Terms & Conditions, please contact us at support@richieraffle.com."
        />

        <View style={{height: 40}} />
      </ScrollView>
    </View>
  );
};

export default PatientTerms;


/* ---------- REUSABLE SECTION COMPONENT ---------- */
const Section = ({title, content}) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.sectionContent}>{content}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    marginTop:rHeight(24)
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 16,
    color: '#070707',
  },

  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#070707',
    marginBottom: 8,
  },

  sectionContent: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4B5563',
  },
});