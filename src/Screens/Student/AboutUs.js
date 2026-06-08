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


const About = ()=>{

const navigation = useNavigation()

const aboutData = [

{
id:'1',
title:'About Our Platform',
description:
'Our platform is designed to bridge the gap between students, job seekers, and experienced professionals. We help learners connect with industry experts to gain career guidance, mentorship, and real-world insights into different technology domains.'
},

{
id:'2',
title:'Our Mission',
description:
'Our mission is to empower students and job seekers by connecting them with experienced professionals across industries. Through meaningful conversations, mentorship, and knowledge sharing, we aim to help individuals make informed career decisions and grow in the technology ecosystem.'
},

{
id:'3',
title:'Our Vision',
description:
'We envision a future where every student or job seeker can easily connect with professionals, learn from their experiences, and discover the right career path in technology and other emerging fields.'
},

{
id:'4',
title:'What We Offer',
description:
'Our platform allows students to explore different career domains such as Software Development, Data Science, Artificial Intelligence, Mobile Development, DevOps, and more. Users can discover professionals working in these fields and connect with them for guidance and networking.'
},

{
id:'5',
title:'For Students & Job Seekers',
description:
'Students and job seekers can explore career categories, connect with professionals, ask questions about industry expectations, and gain practical insights that help them prepare for real-world jobs and internships.'
},

{
id:'6',
title:'For Professionals',
description:
'Professionals can share their knowledge, mentor aspiring learners, and contribute to building a stronger tech community. By connecting with students, professionals help shape the next generation of talent.'
},

{
id:'7',
title:'Our Commitment',
description:
'We are committed to creating a safe, supportive, and growth-focused community where students, job seekers, and professionals collaborate to share knowledge, opportunities, and career guidance.'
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
About Us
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

export default About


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