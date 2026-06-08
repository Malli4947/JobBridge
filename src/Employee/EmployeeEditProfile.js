import {
View,
Text,
StatusBar,
Image,
TouchableOpacity,
TextInput,
Modal,
ScrollView,
Alert,
Platform,
PermissionsAndroid,
BackHandler,
StyleSheet,
KeyboardAvoidingView
} from 'react-native';

import React,{useState,useEffect} from 'react';

import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from "react-native-linear-gradient";
import {useNavigation} from '@react-navigation/native';

import {launchCamera,launchImageLibrary} from 'react-native-image-picker';

import Icon from 'react-native-vector-icons/Ionicons';
import { rWidth } from '../Themes/pixalSizes';

const EmployeeProfileEdit = ({route})=>{

const navigation = useNavigation()

const userData = route?.params?.userData || {}

const [avatarUri,setAvatarUri] = useState("")
const [modalVisible,setModalVisible] = useState(false)

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")

const [imageFile,setImageFile] = useState(null)


/* =============================
   LOAD USER DATA
============================= */

useEffect(()=>{

if(userData){

setName(userData?.name || "")
setEmail(userData?.email || "")
setPhone(userData?.phone || "")
setAvatarUri(userData?.profileImage || "")

}

},[userData])



/* =============================
   CAMERA PERMISSION
============================= */

const requestCameraPermission = async()=>{

if(Platform.OS === "android"){

const granted = await PermissionsAndroid.request(
PermissionsAndroid.PERMISSIONS.CAMERA
)

return granted === PermissionsAndroid.RESULTS.GRANTED

}

return true

}



/* =============================
   OPEN CAMERA
============================= */

const openCamera = async()=>{

const permission = await requestCameraPermission()

if(!permission) return

launchCamera(
{
mediaType:"photo",
quality:0.7
},
(response)=>{

if(response.didCancel) return

if(response.assets && response.assets.length>0){

const asset = response.assets[0]

setAvatarUri(asset.uri)

setImageFile({
uri:asset.uri,
name:asset.fileName || "photo.jpg",
type:asset.type || "image/jpeg"
})

setModalVisible(false)

}

})

}



/* =============================
   OPEN GALLERY
============================= */

const openGallery = ()=>{

launchImageLibrary(
{
mediaType:"photo",
quality:0.7
},
(response)=>{

if(response.didCancel) return

if(response.assets && response.assets.length>0){

const asset = response.assets[0]

setAvatarUri(asset.uri)

setImageFile({
uri:asset.uri,
name:asset.fileName || "photo.jpg",
type:asset.type || "image/jpeg"
})

setModalVisible(false)

}

})

}



/* =============================
   BACK BUTTON
============================= */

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



/* =============================
   SAVE PROFILE
============================= */

const handleSave = ()=>{

Alert.alert("Success","Profile Updated")

navigation.goBack()

}



/* =============================
   UI
============================= */

return(

 <View style={styles.container}>

 <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<TouchableOpacity onPress={()=>navigation.goBack()}>
<Icon name="arrow-back" size={26} color="#fff"/>
</TouchableOpacity>

<Text style={styles.headerTitle}>
 Profile Edit
</Text>

<View style={{width:30}}/>

</LinearGradient>



<KeyboardAvoidingView
behavior={Platform.OS === "ios" ? "padding" : undefined}
style={{flex:1}}
>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{padding:20}}
>



{/* PROFILE IMAGE */}

<View style={styles.imageBox}>

<Image
source={
avatarUri
? {uri:avatarUri}
: require("../assets/Images/user_Img.png")
}
style={styles.avatar}
/>

<TouchableOpacity
style={styles.imageBtn}
onPress={()=>setModalVisible(true)}
>

<Icon name="camera-outline" size={16} color="#2563EB"/>

<Text style={styles.imageText}>
Change Photo
</Text>

</TouchableOpacity>

</View>



{/* NAME */}

<View style={styles.inputBox}>

<Text style={styles.label}>
Name
</Text>

<TextInput
placeholder="Enter your name"
placeholderTextColor={'#070707'}
value={name}
onChangeText={(text)=>setName(text)}
style={styles.input}
/>

</View>



{/* EMAIL */}

<View style={styles.inputBox}>

<Text style={styles.label}>
Email
</Text>

<TextInput
placeholder="Enter email"
placeholderTextColor={'#070707'}
value={email}
onChangeText={(text)=>setEmail(text)}
keyboardType="email-address"
style={styles.input}
/>

</View>



{/* PHONE */}

<View style={styles.inputBox}>

<Text style={styles.label}>
Phone
</Text>

<TextInput
placeholder="Enter phone"
placeholderTextColor={'#070707'}
value={phone}
onChangeText={(text)=>setPhone(text)}
keyboardType="phone-pad"
style={styles.input}
/>

</View>



<View style={{height:120}}/>

</ScrollView>

</KeyboardAvoidingView>



{/* SAVE BUTTON */}

<TouchableOpacity
style={styles.saveBtn}
onPress={handleSave}
>

<Text style={styles.saveText}>
Save Details
</Text>

</TouchableOpacity>



{/* IMAGE PICKER MODAL */}

<Modal
visible={modalVisible}
transparent
animationType="slide"
>

<View style={styles.modalWrap}>

<View style={styles.modalCard}>

<TouchableOpacity
style={styles.modalBtn}
onPress={openCamera}
>

<Icon name="camera-outline" size={22}/>

<Text style={styles.modalText}>
Take Photo
</Text>

</TouchableOpacity>


<TouchableOpacity
style={styles.modalBtn}
onPress={openGallery}
>

<Icon name="images-outline" size={22}/>

<Text style={styles.modalText}>
Choose from Gallery
</Text>

</TouchableOpacity>


<TouchableOpacity
style={styles.modalCancel}
onPress={()=>setModalVisible(false)}
>

<Text style={{color:"#EF4444",fontWeight:"700"}}>
Cancel
</Text>

</TouchableOpacity>

</View>

</View>

</Modal>


</View>

)

}

export default EmployeeProfileEdit;



const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC"
},

header:{
paddingTop:48,
paddingBottom:20,
paddingHorizontal:20,
flexDirection:"row",
alignItems:"center",
// justifyContent:"space-between"
},

headerTitle:{
color:"#fff",
fontSize:22,
fontWeight:"700",
marginLeft:rWidth(16)
},


imageBox:{
alignItems:"center",
marginTop:20
},

avatar:{
width:110,
height:110,
borderRadius:60,
borderWidth:3,
borderColor:"#2563EB"
},

imageBtn:{
flexDirection:"row",
alignItems:"center",
marginTop:10,
backgroundColor:"#EEF2FF",
paddingHorizontal:14,
paddingVertical:6,
borderRadius:20
},

imageText:{
color:"#2563EB",
marginLeft:5,
fontWeight:"600"
},

inputBox:{
marginTop:20
},

label:{
fontSize:14,
fontWeight:"700",
color:"#0F172A",
marginBottom:6
},

input:{
backgroundColor:"#fff",
borderWidth:1,
borderColor:"#E2E8F0",
borderRadius:12,
height:50,
paddingHorizontal:14
},

saveBtn:{
backgroundColor:"#F97316",
marginHorizontal:20,
paddingVertical:12,
borderRadius:14,
alignItems:"center",
position:"absolute",
bottom:20,
left:0,
right:0
},

saveText:{
color:"#fff",
fontWeight:"700",
fontSize:16
},

modalWrap:{
flex:1,
justifyContent:"flex-end",
backgroundColor:"rgba(0,0,0,0.4)"
},

modalCard:{
backgroundColor:"#fff",
padding:20,
borderTopLeftRadius:20,
borderTopRightRadius:20
},

modalBtn:{
flexDirection:"row",
alignItems:"center",
paddingVertical:15
},

modalText:{
marginLeft:10,
fontSize:16
},

modalCancel:{
marginTop:10,
alignItems:"center"
}

})