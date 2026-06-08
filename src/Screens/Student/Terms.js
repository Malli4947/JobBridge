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


const Terms = ()=>{

const navigation = useNavigation()

const termsData = [

{
id:'1',
title:'Acceptance of Terms',
description:
'By accessing or using this platform, you agree to comply with these Terms and Conditions. These terms govern your use of the platform and the services provided to students, job seekers, and professionals.'
},

{
id:'2',
title:'Eligibility',
description:
'Users must be at least 18 years old to create an account and use the platform. By registering, you confirm that the information you provide is accurate, complete, and up to date.'
},

{
id:'3',
title:'User Accounts',
description:
'Users must create an account to access platform features such as connecting with professionals, exploring career categories, and sending messages. Users are responsible for maintaining the confidentiality of their account credentials.'
},

{
id:'4',
title:'Platform Purpose',
description:
'This platform is designed to help students and job seekers connect with experienced professionals across various industries. The platform provides networking opportunities, career insights, and mentorship guidance.'
},

{
id:'5',
title:'User Responsibilities',
description:
'Users must behave professionally and respectfully when interacting with other members. Any misuse of the platform including harassment, spam, impersonation, or fraudulent activity is strictly prohibited.'
},

{
id:'6',
title:'Professional Conduct',
description:
'Professionals who join the platform are encouraged to provide genuine career advice and insights based on their real experience. Misleading information or misuse of the platform may result in account suspension.'
},

{
id:'7',
title:'Platform Usage',
description:
'Users may explore categories, connect with professionals, and communicate for learning and networking purposes. The platform should not be used for illegal activities or unauthorized commercial promotions.'
},

{
id:'8',
title:'Privacy and Data',
description:
'We collect basic information such as name, email, phone number, and professional interests to improve user experience and enable connections. Please refer to our Privacy Policy for more details.'
},

{
id:'9',
title:'Limitation of Liability',
description:
'The platform facilitates connections between users but does not guarantee job placements, mentorship outcomes, or professional advice accuracy. Users interact at their own discretion.'
},

{
id:'10',
title:'Account Suspension',
description:
'We reserve the right to suspend or terminate accounts that violate these Terms and Conditions, misuse the platform, or engage in harmful activities.'
},

{
id:'11',
title:'Updates to Terms',
description:
'These Terms and Conditions may be updated periodically to improve platform policies. Continued use of the platform indicates acceptance of any updates.'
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

export default Terms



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