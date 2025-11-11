import { View, Text, Image, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useTheme, TextInput } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

export default function Demoeditprofile({ navigation }) {

  const { colors } = useTheme();

  const [name, setname] = useState("")
  const namedetails = (name) => {
    setname(name)
    console.log(name);
  }
  const [username, setusername] = useState("")
  const usernamedetails = (name) => {
    setusername(name)
    console.log(name);
  }
  const [mobile, setmobile] = useState("")
  const mobiledetails = (name) => {
    setmobile(name)
    console.log(name);
  }
  const [bio, setbio] = useState("")
  const biodetails = (name) => {
    setbio(name)
    console.log(name);
  }
  const [mailid, setmail] = useState("")
  const maildetails = (name) => {
    setmail(name)
    console.log(name);
  }

  const userprofile = () => {
    if (name == "") {
      Alert.alert("please enter name")
    }
    else if (username == "") {
      Alert.alert("please enter username")
    }
    else if (mobile == "") {
      Alert.alert("please enter mobile")
    }
    else if (bio == "") {
      Alert.alert("please enter bio")
    }
    else if (mailid == "") {
      Alert.alert("please enter email")
    }

    else if (name.length <= 4) {
      Alert.alert("name should be more than 4 letters")
    }
    else if (username.length <= 3) {
      Alert.alert("lastname should be more than 3 letters")
    }
    else if (mobile.length <= 9) {
      Alert.alert("mobile should be more than 9 numbers")
    }
    else if (bio.length <= 8) {
      Alert.alert("bio should be more than 7 letters")
    }
    else if (mailid.length <= 8) {
      Alert.alert("mail id  should be more than 7 letters")
    }
    else {
      navigation.navigate("Demoprofile")
    }
  }



  return (

    <View style={{ flex: 1, backgroundColor: colors.primary }}>

      <View style={{ flexDirection: 'row', width: '100%', height: 50, backgroundColor: colors.primary }}>
        <Icon name='arrow-left' color={colors.text} size={23} style={{ width: 36, height: 36, borderRadius: 18, marginTop: 11, marginStart: 14 }} onPress={() => { navigation.goBack() }} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        <Image source={require("../Image/Avatar.png")} resizeMode='cover' style={{ height: 80, width: '22%', justifyContent: 'center', borderRadius: 5, alignSelf: 'center', marginTop: 40,backgroundColor:'transparent' }}></Image>
      </View>

      <Icon name='check' color={colors.text} size={24} style={{ position: 'absolute', top: 10, right: 15, zIndex: 10, width: 36, height: 36, backgroundColor: '#ffffff90', borderRadius: 18, justifyContent: 'center', textAlign: 'center', textAlignVertical: 'center' }} onPress={userprofile} />

      <TextInput textAlign='left' textAlignVertical='center' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' activeUnderlineColor={colors.text} underlineColor={colors.g} placeholder='Name' onChangeText={namedetails} value={name} style={{ fontSize: 15, width: '90%', backgroundColor: 'transparent', textAlignVertical: 'center', borderRadius: 5, height: 48, marginStart: 20, marginTop: 30 }}></TextInput>
      <TextInput textAlign='left' textAlignVertical='center' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' activeUnderlineColor={colors.text} underlineColor={colors.g} placeholder='Username' onChangeText={usernamedetails} value={username} style={{ fontSize: 15, width: '90%', backgroundColor: 'transparent', textAlignVertical: 'center', borderRadius: 5, height: 48, marginStart: 20 }}></TextInput>
      <TextInput textAlign='left' textAlignVertical='center' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' activeUnderlineColor={colors.text} underlineColor={colors.g} placeholder='Mobile' onChangeText={mobiledetails} value={mobile} style={{ fontSize: 15, width: '90%', backgroundColor: 'transparent', textAlignVertical: 'center', borderRadius: 5, height: 48, marginStart: 20 }} keyboardType='number-pad'></TextInput>
      <TextInput textAlign='left' textAlignVertical='center' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' activeUnderlineColor={colors.text} underlineColor={colors.g} placeholder='Bio' onChangeText={biodetails} value={bio} style={{ fontSize: 15, width: '90%', backgroundColor: 'transparent', textAlignVertical: 'center', borderRadius: 5, height: 48, marginStart: 20 }} keyboardType='number-pad'></TextInput>
      <TextInput textAlign='left' textAlignVertical='center' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' activeUnderlineColor={colors.text} underlineColor={colors.g} placeholder='Email' onChangeText={maildetails} value={mailid} style={{ fontSize: 15, width: '90%', backgroundColor: 'transparent', textAlignVertical: 'center', borderRadius: 5, height: 48, marginStart: 20 }}></TextInput>


    </View>
  )
}








