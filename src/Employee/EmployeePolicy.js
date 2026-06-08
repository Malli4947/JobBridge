import {
View,
Text,
TouchableOpacity,
StyleSheet,
StatusBar,
BackHandler,
ScrollView,
Linking
} from 'react-native';

import React,{useEffect} from 'react';

import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import {useNavigation} from '@react-navigation/native';

const EmployeePrivacyPolicy = ()=>{

const navigation = useNavigation()

const privacyData = [

{
id:'1',
title:'Information We Collect',
description:
'When professionals create an account on our platform, we may collect basic details such as name, email address, phone number, job role, company, and professional experience to help students discover and connect with industry experts.'
},

{
id:'2',
title:'Professional Profile Information',
description:
'Employees may choose to share information including their job title, organization, years of experience, skills, and areas of expertise. This helps students and job seekers understand your professional background before requesting a connection.'
},

{
id:'3',
title:'How We Use Your Information',
description:
'Your information is used to help students and job seekers discover professionals in specific domains such as Software Development, Artificial Intelligence, Data Science, DevOps, and other career paths. It also enables connection requests and mentorship interactions.'
},

{
id:'4',
title:'Communication',
description:
'Professionals may receive notifications about connection requests, messages from students, mentorship requests, and platform updates. These communications are strictly related to improving professional networking and mentorship.'
},

{
id:'5',
title:'Data Protection',
description:
'We implement appropriate security measures to protect professional data from unauthorized access, misuse, or disclosure. Your profile information is handled with strict privacy and security practices.'
},

{
id:'6',
title:'Data Sharing',
description:
'We do not sell or rent employee or professional data to third parties. Your information is only visible to users within the platform to enable meaningful career guidance and professional networking.'
},

{
id:'7',
title:'Professional Control',
description:
'Employees have full control over their profile information and can update or modify their professional details at any time. You may also deactivate your account or request removal of your data through our support team.'
},

{
id:'8',
title:'Responsible Use',
description:
'Professionals are expected to maintain respectful and professional communication when interacting with students and job seekers. Any misuse of the platform may result in account restrictions or suspension.'
}

]

useEffect(()=>{

const backHandler = BackHandler.addEventListener(
"hardwareBackPress",
()=>{
navigation.goBack()
return true
}
)

return ()=>backHandler.remove()

},[])

return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="dark-content" translucent backgroundColor="transparent"/>

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<TouchableOpacity onPress={()=>navigation.goBack()}>
<Icon name="arrow-back" size={26} color="#fff"/>
</TouchableOpacity>

<Text style={styles.headerTitle}>
Privacy Policy
</Text>

<View style={{width:30}}/>

</LinearGradient>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{padding:20}}
>

{
privacyData.map(item=>(
<View key={item.id} style={styles.card}>

<Text style={styles.title}>
{item.title}
</Text>

<Text style={styles.description}>
{item.description}
</Text>

</View>
))
}

<View style={styles.contactCard}>

<Text style={styles.contactTitle}>
Contact Us
</Text>

<Text style={styles.description}>
If you have questions regarding privacy or data protection, please contact us.
</Text>

<Text
style={styles.link}
onPress={()=>Linking.openURL("mailto:mallimalli49@gmail.com")}
>
📧 mallimalli49@gmail.com
</Text>

<Text
style={styles.link}
onPress={()=>Linking.openURL("tel:6304434947")}
>
📞 +91 6304434947
</Text>

</View>

<View style={{height:100}}/>

</ScrollView>

</SafeAreaView>

)

}

export default EmployeePrivacyPolicy


const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC"
},

header:{
paddingTop:24,
paddingBottom:20,
paddingHorizontal:20,
flexDirection:"row",
alignItems:"center"
},

headerTitle:{
color:"#fff",
fontSize:22,
fontWeight:"700",
marginLeft:16
},

card:{
backgroundColor:"#fff",
borderRadius:16,
padding:18,
marginBottom:16,
borderWidth:1,
borderColor:"#E2E8F0"
},

title:{
fontSize:16,
fontWeight:"700",
color:"#0F172A",
marginBottom:6
},

description:{
fontSize:14,
color:"#64748B",
lineHeight:20
},

contactCard:{
backgroundColor:"#EEF2FF",
borderRadius:16,
padding:18
},

contactTitle:{
fontSize:16,
fontWeight:"700",
marginBottom:6,
color:"#0F172A"
},

link:{
marginTop:6,
color:"#2563EB",
fontWeight:"600"
}

})