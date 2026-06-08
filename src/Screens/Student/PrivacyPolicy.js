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



const PrivacyPolicy = ()=>{

const navigation = useNavigation()


const privacyData = [

{
id:'1',
title:'Information We Collect',
description:
'When you create an account on our platform, we may collect basic information such as your name, email address, phone number, and professional interests to help connect you with relevant professionals and opportunities.'
},

{
id:'2',
title:'Profile Information',
description:
'Students and job seekers may provide additional information such as education details, career interests, and skills. Professionals may share their job role, company, experience, and technical expertise to help others learn from their journey.'
},

{
id:'3',
title:'How We Use Your Information',
description:
'We use the collected information to help users discover professionals, connect with mentors, enable messaging features, improve recommendations, and enhance the overall user experience.'
},

{
id:'4',
title:'Communication',
description:
'Your contact details may be used to send notifications related to connections, messages, updates, or platform improvements. We do not send unnecessary promotional communications.'
},

{
id:'5',
title:'Data Protection',
description:
'We take appropriate technical and organizational measures to protect your personal information from unauthorized access, misuse, or loss.'
},

{
id:'6',
title:'Data Sharing',
description:
'We do not sell or rent your personal data to third parties. Limited information may only be shared when necessary to operate the platform or comply with legal requirements.'
},

{
id:'7',
title:'User Control',
description:
'Users can update their profile information anytime. If you wish to deactivate your account or remove your data, you may contact our support team.'
},

{
id:'8',
title:'Contact Us',
description:
'If you have any questions regarding this Privacy Policy or your personal information, please contact our support team via email or phone.'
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

export default PrivacyPolicy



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