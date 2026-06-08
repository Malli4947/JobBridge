import React, { useState } from "react";
import {
View,
Text,
StyleSheet,
TouchableOpacity,
TextInput,
FlatList,
KeyboardAvoidingView,
Platform,
StatusBar,
Image,
Linking
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const EmployeeChatScreen = ({route,navigation})=>{

const {employee} = route.params || {};
// console.log('employee',employee);

const [message,setMessage] = useState("")
const [messages,setMessages] = useState([
{
id:"1",
text:"Hi 👋",
sender:"employee"
},
{
id:"2",
text:"Hello! How can I help you?",
sender:"employee"
}
])


const handleCall = () => {

const phoneNumber = "6304434947";

const url = `tel:${phoneNumber}`;

Linking.openURL(url).catch(err =>
console.log("Error opening dialer", err)
);

};

const sendMessage = ()=>{

if(message.trim()==="") return

const newMessage={
id:Date.now().toString(),
text:message,
sender:"student"
}

setMessages([...messages,newMessage])
setMessage("")

}



const renderItem = ({item})=>{

const isMe = item.sender==="student"

return(

<View
style={[
styles.messageRow,
isMe ? styles.right : styles.left
]}
>

<View
style={[
styles.bubble,
isMe ? styles.myBubble : styles.otherBubble
]}
>

<Text style={[
styles.messageText,
isMe && {color:"#fff"}
]}>
{item.text}
</Text>

</View>

</View>

)

}



return(

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.container}
>

<StatusBar barStyle="dark-content" backgroundColor={'#FFF'}/>


{/* HEADER */}

<View style={styles.header}>

<TouchableOpacity onPress={()=>navigation.goBack()}>
<Icon name="arrow-back" size={26} color="#fff"/>
</TouchableOpacity>

<Image
source={{uri:employee?.avatar}}
style={styles.avatar}
/>

<View style={{flex:1}}>

<Text style={styles.name}>
{employee?.name}
</Text>

<Text style={styles.role}>
{employee?.role}
</Text>

</View>

<TouchableOpacity onPress={handleCall}>
<Icon name="call-outline" size={22} color="#fff"/>
</TouchableOpacity>

</View>



{/* CHAT LIST */}

<FlatList
data={messages}
keyExtractor={(item)=>item.id}
renderItem={renderItem}
contentContainerStyle={{padding:15}}
/>



{/* INPUT */}

<KeyboardAvoidingView
behavior={Platform.OS==="ios"?"padding":undefined}
>

<View style={styles.inputRow}>

<TextInput
placeholder="Type your message..."
placeholderTextColor="#070707"
style={styles.input}
value={message}
onChangeText={setMessage}
/>

<TouchableOpacity
style={styles.sendBtn}
onPress={sendMessage}
>

<Icon name="send" size={18} color="#fff"/>

</TouchableOpacity>

</View>

</KeyboardAvoidingView>


</LinearGradient>

)

}

export default EmployeeChatScreen;

const styles = StyleSheet.create({

container:{
flex:1
},

header:{
flexDirection:"row",
alignItems:"center",
paddingHorizontal:15,
paddingTop:48,
paddingBottom:15
},

avatar:{
width:40,
height:40,
borderRadius:20,
marginHorizontal:10
},

name:{
color:"#fff",
fontWeight:"700",
fontSize:16
},

role:{
color:"#E2E8F0",
fontSize:12
},



messageRow:{
marginVertical:6,
flexDirection:"row"
},

left:{
justifyContent:"flex-start"
},

right:{
justifyContent:"flex-end"
},



bubble:{
maxWidth:"75%",
padding:12,
borderRadius:16
},

myBubble:{
backgroundColor:"#F97316"
},

otherBubble:{
backgroundColor:"#fff"
},

messageText:{
color:"#111",
fontSize:14
},



inputRow:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"#fff",
margin:12,
borderRadius:30,
paddingHorizontal:10
},

input:{
flex:1,
height:45,
paddingHorizontal:10,
color:'#070707'
},

sendBtn:{
backgroundColor:"#2563EB",
padding:10,
borderRadius:20
}

})