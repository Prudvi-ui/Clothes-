import { View, Text,StyleSheet } from 'react-native'
import React from 'react'
import { useTheme, Card,Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { Dropdown } from 'react-native-element-dropdown';
import  { useState, useEffect } from 'react';



export default function Success({navigation}){
const{colors}=useTheme();

const home=()=>{
    navigation.navigate("Demodelivery")
}
const home2=()=>{
    navigation.navigate("demobottomtab")
}
return(

    <View style={{flex:1,backgroundColor:colors.primary,justifyContent:'center'}}>

<Card style={{width:'19%',height:80,backgroundColor:'green',alignSelf:'center',justifyContent:'center',borderRadius:56,}}>
<Icon name='check' color={colors.primary} size={36}  style={{alignSelf:'center',}} />

</Card>
<Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold' ,marginTop:14,alignSelf:'center'}}>Order Successfully Placed</Text>
<Text style={{ color: colors.text, justifyContent: 'center', fontSize: 15, fontWeight: '600' ,marginTop:7,alignSelf:'center'}}>Order ID:323456</Text>
<Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.e} labelStyle={{ fontSize: 19, fontWeight: 'bold', color:colors.primary }} style={{ width: '65%', height: 50, borderColor:colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius:5, margin:7 }}onPress={home} >
                      Track Order
      </Button >
      <Button style={{width:'66%',height:47,backgroundColor:colors.primary,alignSelf:'center',borderColor:colors.e,borderWidth:1,margin:3}} labelStyle={{color:colors.e,fontSize:17,padding:3}}onPress={home2}>Continue Shopping
        </Button> 

    </View>



)


}