import { View, Text, ScrollView, SafeAreaView, Alert, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TextInput, Button, useTheme, Card } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Address from './Address';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function Demoregistration({ navigation }) {

  const { colors } = useTheme();


  const [Password, setPassword] = useState("")
  const[ConfirmPassword,setConfirmPassword]=useState('');
  const [PhoneNumber, setPhoneNumber] = useState("")
  const [UserName,setUserName]=useState("")
  const[Email,setEmail]=useState('')
  const[address,setAddress]=useState('')
  const [Profilepic,setProfilePic]=useState('');
  const [Emergency,setEmergency]=useState('')
  const [isLoading, setIsLoading] = useState(false);

  // const
  const [visibles, setvisibles] = useState(true);
  const [visible, setvisible] = useState(true);

  
  const passVisible = () => {
    setvisible(!visible);
  }
  const passVisibles = () => {
    setvisibles(!visibles);
  }

  
  const handleGetStarted = async () => {
    setIsLoading(true);
   
    try {
   console.log("done1",PhoneNumber)
      const response = await fetch('http://10.0.2.2:3000/user/create-user', {
        method: 'POST',
        body: JSON.stringify({
          user_name:UserName,
          email:Email,
          password:Password,
          confirm_password:ConfirmPassword,
          mobile_number: PhoneNumber,
        }),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      navigation.navigate("Demologin")
 console.log("done2")
      if (!response.ok) {
        throw new Error('Failed to login. Status: ' + response.status);
      }
      const data = await response.json();
       console.log("stor data sucussfully ===> ", data)
      if(data.success){
      
        navigation.navigate("Demologin")
      }else{
        alert("please Recheck your Mobile Number")
      }
      // Navigate to Home screen
      // navigation.navigate('Home', { data: data });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  
    
  };


  return (
    <SafeAreaView>

      <ScrollView>

        <View style={{ flex: 1, backgroundColor: colors.d, height: Dimensions.get('window').height }}>


          <TextInput textAlign='left' left={<TextInput.Icon icon={'account-outline'}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Username'value={UserName} onChangeText={setUserName}  style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20 }}></TextInput>
          <TextInput textAlign='left' left={<TextInput.Icon icon={'email-outline'}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Email'  value={Email} onChangeText={setEmail} style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20 }}></TextInput>

          <TextInput textAlign='left' left={<TextInput.Icon icon={'phone'}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Phone Number'  value={PhoneNumber} onChangeText={setPhoneNumber} style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20 }}></TextInput>
          <TextInput textAlign='left' left={<TextInput.Icon icon={'lock'}></TextInput.Icon>} right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={passVisible}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' secureTextEntry={visible} activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Password' onChangeText={setPassword} value={Password} style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 5, marginStart: 28, marginTop: 20 }}></TextInput>

          <TextInput textAlign='left' left={<TextInput.Icon icon={'lock'}></TextInput.Icon>} right={<TextInput.Icon icon={visibles ? 'eye-off' : 'eye'} onPress={passVisibles}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' secureTextEntry={visibles} activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Confirm Password' onChangeText={setConfirmPassword} value={ConfirmPassword} style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 5, marginStart: 28, marginTop: 20 }}></TextInput>

          <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.e} labelStyle={{ fontSize: 20, fontWeight: 'bold', color: colors.primary }} style={{ width: '60%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 10, marginTop: 80 }} onPress={handleGetStarted}>
            REGISTER
          </Button >

        </View>
      </ScrollView>
    </SafeAreaView>

  )
}