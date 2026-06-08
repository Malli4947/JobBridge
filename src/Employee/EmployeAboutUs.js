import {
View,
Text,
TouchableOpacity,
StyleSheet,
StatusBar,
BackHandler,
ScrollView
} from 'react-native';

import React,{useEffect} from 'react';

import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import {useNavigation} from '@react-navigation/native';


const EmployeeAbout = ()=>{

const navigation = useNavigation()

const aboutData = [

{
id:'1',
title:'About the Platform',
description:
'Our platform connects experienced professionals with students and job seekers who are looking for guidance in their careers. As a professional, you can share your knowledge, experiences, and industry insights to help others grow and succeed.'
},

{
id:'2',
title:'Our Mission',
description:
'Our mission is to build a strong professional community where experienced employees mentor students and job seekers. By sharing real-world knowledge and career advice, professionals can help individuals prepare for the technology industry and other emerging career paths.'
},

{
id:'3',
title:'Our Vision',
description:
'We envision a future where professionals across different industries actively support students and job seekers by providing mentorship, referrals, and career guidance through one unified platform.'
},

{
id:'4',
title:'Opportunities for Professionals',
description:
'Professionals on this platform can connect with aspiring students, guide them through career paths, answer industry-related questions, and help them understand real-world job expectations in fields like Software Development, Data Science, Artificial Intelligence, DevOps, Cloud Engineering, and more.'
},

{
id:'5',
title:'Mentorship & Networking',
description:
'Employees can build meaningful professional connections by mentoring students, sharing their expertise, and expanding their professional network. This platform enables professionals to make a positive impact on the next generation of talent.'
},

{
id:'6',
title:'Professional Contribution',
description:
'By participating as a mentor, professionals contribute to the growth of the tech community. Sharing practical insights, interview preparation tips, and industry best practices helps students develop the skills required to succeed in their careers.'
},

{
id:'7',
title:'Our Commitment',
description:
'We are committed to providing a secure and professional environment where employees, students, and job seekers can interact respectfully, exchange knowledge, and build meaningful career connections.'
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
About Platform
</Text>

<View style={{width:30}}/>

</LinearGradient>



<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{padding:20}}
>

{
aboutData.map(item=>(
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

<View style={{height:100}}/>

</ScrollView>

</SafeAreaView>

)

}

export default EmployeeAbout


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
}

})