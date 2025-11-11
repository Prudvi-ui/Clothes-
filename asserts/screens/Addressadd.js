import { View, Text, ScrollView, Alert, StyleSheet, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useTheme, TextInput, Button } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Demoaddress({navigation}) {
  const { colors } = useTheme();

  const [firstname, setfirstname] = useState("")
  const firstnamedetails = (name) => {
    setfirstname(name)
    console.log(name);
  }

  const [mobilenumber, setmobilenumber] = useState("")
  const mobilenumberdetails = (name) => {
    setmobilenumber(name)
    console.log(name);
  }
  const [address, setaddress] = useState("")
  const addressdetails = (name) => {
    setaddress(name)
    console.log(name);
  }
  const [city, setcity] = useState("")
  const citydetails = (name) => {
    setcity(name)
    console.log(name);
  }
  const [pincode, setpincode] = useState("")
  const pincodedetails = (name) => {
    setpincode(name)
    console.log(name);
  }
  const [state, setstate] = useState("")
  const statedetails = (name)=>{
    setstate(name)
    console.log(name)
  }
  const [street, setstreet] = useState("")
  const streetdetails = (name) => {
    setstreet(name)
    console.log(name);
  }
  const [floor, setfloor] = useState("")
  const floordetails = (name) => {
    setfloor(name)
    console.log(name);
  }
 
  
  return (
    <SafeAreaView>
      <ScrollView>
        <View style={{ flex: 1, backgroundColor: colors.primary }}>

        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Username'onChangeText={firstnamedetails}value= {firstname}  style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>

        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Area'onChangeText={addressdetails} value={address}  style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>
        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Street name/Locality'onChangeText={streetdetails}value={street} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>
        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Floor/Flat/House No.' onChangeText={floordetails}value={floor}   style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>
        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='City'onChangeText={citydetails} value={city}  style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>
        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='State' onChangeText={statedetails} value={state}   style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>
        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Contact Number 'onChangeText={mobilenumberdetails}value={mobilenumber} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>
        <TextInput textAlign='left'   textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Pin Code 'onChangeText={pincodedetails}  value={pincode}  style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3,  marginStart:28,marginTop:20 ,borderColor:colors.e,borderWidth:0.1}}></TextInput>

               
      <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.e} labelStyle={{ fontSize: 22, fontWeight: 'bold', color:colors.primary }} style={{ width: '45%', height: 50, borderColor:colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius:5, marginTop:20,marginBottom:30 }}onPress={()=>navigation.navigate('Demoinvoice')}>
                      Save
      </Button >

        </View>
        
      </ScrollView>
    </SafeAreaView>
  )
}
