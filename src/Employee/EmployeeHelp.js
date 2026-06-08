import {
View,
Text,
TouchableOpacity,
StyleSheet,
StatusBar,
Linking,
BackHandler,
ScrollView
} from 'react-native';

import React,{useEffect} from 'react';

import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import {useNavigation} from '@react-navigation/native';



const EmployeeHelp = ()=>{

const navigation = useNavigation()


const handleCall = ()=>{
Linking.openURL("tel:6304434947")
}

const handleEmail = ()=>{
Linking.openURL("mailto:mallimalli49@gmail.com")
}



/* BACK BUTTON */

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


{/* HEADER */}

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<TouchableOpacity onPress={()=>navigation.goBack()}>
<Icon name="arrow-back" size={26} color="#fff"/>
</TouchableOpacity>

<Text style={styles.headerTitle}>
Help & Support
</Text>

<View style={{width:30}}/>

</LinearGradient>



<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{padding:20}}
>



{/* INTRO */}

<View style={styles.card}>

<View style={styles.iconWrap}>
<Icon name="help-circle-outline" size={32} color="#2563EB"/>
</View>

<Text style={styles.title}>
Need Assistance?
</Text>

<Text style={styles.description}>
Welcome to the support center. If you are experiencing issues, have questions about using the app, or need help with referrals, our support team is here to assist you.
</Text>

</View>



{/* PHONE SUPPORT */}

<View style={styles.card}>

<View style={styles.row}>

<View style={styles.supportIcon}>
<Icon name="call-outline" size={22} color="#fff"/>
</View>

<View style={{flex:1}}>

<Text style={styles.supportTitle}>
Phone Support
</Text>

<Text style={styles.supportDesc}>
Speak directly with our support team for immediate assistance.
</Text>

</View>

</View>

<TouchableOpacity
style={styles.actionBtn}
onPress={handleCall}
>

<Text style={styles.actionText}>
Call Now
</Text>

</TouchableOpacity>

</View>



{/* EMAIL SUPPORT */}

<View style={styles.card}>

<View style={styles.row}>

<View style={[styles.supportIcon,{backgroundColor:"#10B981"}]}>
<Icon name="mail-outline" size={22} color="#fff"/>
</View>

<View style={{flex:1}}>

<Text style={styles.supportTitle}>
Email Support
</Text>

<Text style={styles.supportDesc}>
Send us an email and our team will respond within 24 hours.
</Text>

</View>

</View>

<TouchableOpacity
style={styles.emailBtn}
onPress={handleEmail}
>

<Text style={styles.emailText}>
Send Email
</Text>

</TouchableOpacity>

</View>



{/* FOOTER */}

<View style={styles.footerCard}>

<Text style={styles.footerText}>
Our goal is to provide the best experience possible.  
If you encounter any issues or have suggestions, please feel free to contact us.
</Text>

</View>



<View style={{height:120}}/>

</ScrollView>



{/* CALL BUTTON */}

<TouchableOpacity
style={styles.callBtn}
onPress={handleCall}
>

<Icon name="call" size={18} color="#fff"/>

<Text style={styles.callText}>
Call Support
</Text>

</TouchableOpacity>


</SafeAreaView>

)

}

export default EmployeeHelp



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

iconWrap:{
alignItems:"center",
marginBottom:10
},

title:{
fontSize:18,
fontWeight:"700",
color:"#0F172A",
textAlign:"center"
},

description:{
color:"#64748B",
fontSize:14,
marginTop:8,
textAlign:"center",
lineHeight:20
},



row:{
flexDirection:"row",
alignItems:"center",
marginBottom:12
},

supportIcon:{
width:40,
height:40,
borderRadius:20,
backgroundColor:"#2563EB",
alignItems:"center",
justifyContent:"center",
marginRight:12
},

supportTitle:{
fontSize:16,
fontWeight:"700",
color:"#0F172A"
},

supportDesc:{
fontSize:13,
color:"#64748B",
marginTop:2
},



actionBtn:{
backgroundColor:"#2563EB",
paddingVertical:12,
borderRadius:10,
alignItems:"center"
},

actionText:{
color:"#fff",
fontWeight:"700"
},



emailBtn:{
backgroundColor:"#10B981",
paddingVertical:12,
borderRadius:10,
alignItems:"center"
},

emailText:{
color:"#fff",
fontWeight:"700"
},



footerCard:{
backgroundColor:"#EEF2FF",
padding:16,
borderRadius:12
},

footerText:{
color:"#475569",
fontSize:13,
textAlign:"center"
},



callBtn:{
flexDirection:"row",
alignItems:"center",
justifyContent:"center",
backgroundColor:"#F97316",
marginHorizontal:20,
paddingVertical:14,
borderRadius:14,
position:"absolute",
bottom:20,
left:0,
right:0
},

callText:{
color:"#fff",
fontWeight:"700",
marginLeft:6,
fontSize:15
}

})