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

const EmployeeTerms = ()=>{

const navigation = useNavigation()

const termsData = [

{
id:'1',
title:'Acceptance of Terms',
description:
'By registering as a professional on this platform, you agree to follow these Terms and Conditions. These terms define the rules for interacting with students, job seekers, and other professionals through the platform.'
},

{
id:'2',
title:'Eligibility for Professionals',
description:
'Professionals joining the platform must provide accurate information regarding their role, company, experience, and expertise. By registering, you confirm that the information shared in your profile is truthful and up to date.'
},

{
id:'3',
title:'Professional Profiles',
description:
'Employees may create professional profiles to share their career experience, industry knowledge, and technical expertise. This information helps students and job seekers understand your professional background before requesting mentorship or guidance.'
},

{
id:'4',
title:'Purpose of the Platform',
description:
'The platform enables professionals to mentor students and job seekers, share career insights, answer industry-related questions, and help individuals understand real-world expectations in different career paths.'
},

{
id:'5',
title:'Professional Responsibilities',
description:
'Professionals are expected to maintain respectful and professional communication while interacting with students or job seekers. Providing misleading advice, harassment, or misuse of the platform is strictly prohibited.'
},

{
id:'6',
title:'Mentorship Conduct',
description:
'Professionals should provide guidance based on their real experiences and knowledge. The platform encourages constructive conversations that help learners improve their skills and understand industry practices.'
},

{
id:'7',
title:'Platform Usage',
description:
'Employees may use the platform to connect with students, respond to messages, provide mentorship, and build professional networks. The platform should not be used for illegal activities, spam, or unauthorized promotions.'
},

{
id:'8',
title:'Privacy and Data Protection',
description:
'We respect the privacy of professionals using the platform. Basic information such as name, job role, and professional experience is used to help students discover mentors. Please refer to our Privacy Policy for detailed information.'
},

{
id:'9',
title:'Limitation of Responsibility',
description:
'The platform only facilitates connections between professionals and learners. We do not guarantee outcomes from mentorship conversations, referrals, or career guidance shared through the platform.'
},

{
id:'10',
title:'Account Suspension',
description:
'We reserve the right to suspend or terminate accounts that violate these Terms and Conditions, misuse the platform, or engage in harmful or unethical activities.'
},

{
id:'11',
title:'Updates to Terms',
description:
'These Terms and Conditions may be updated periodically to improve the platform and community guidelines. Continued use of the platform indicates acceptance of these updates.'
},

{
id:'12',
title:'Contact Us',
description:
'If you have questions regarding these Terms and Conditions, please contact our support team.'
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

const handleEmail = ()=>{
Linking.openURL("mailto:mallimalli49@gmail.com")
}

return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="dark-content" translucent backgroundColor="transparent"/>

{/* HEADER */}

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<TouchableOpacity onPress={()=>navigation.goBack()}>
<Icon name="arrow-back" size={26} color="#fff"/>
</TouchableOpacity>

<Text style={styles.headerTitle}>
Terms & Conditions
</Text>

<View style={{width:30}}/>

</LinearGradient>


<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{padding:20}}
>

{
termsData.map(item=>(
<View key={item.id} style={styles.card}>

<Text style={styles.title}>
{item.title}
</Text>

{item.id !== '12' ? (

<Text style={styles.description}>
{item.description}
</Text>

) : (

<View>

<Text style={styles.description}>
If you have questions regarding these Terms and Conditions please contact us:
</Text>

<Text
style={styles.link}
onPress={handleEmail}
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

)}

</View>
))
}

<View style={{height:100}}/>

</ScrollView>

</SafeAreaView>

)

}

export default EmployeeTerms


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

link:{
marginTop:6,
color:"#2563EB",
fontWeight:"600"
}

})