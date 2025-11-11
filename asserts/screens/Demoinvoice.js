import { View, Text,StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { useTheme, Card,Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { Dropdown } from 'react-native-element-dropdown';
import  { useState, useEffect } from 'react';
export default function Demoinvoice({navigation}){
const{colors}=useTheme();

    return(
        <View style={{flex:1,backgroundColor:colors.primary}}>
<View style={{ flexDirection: 'row', justifyContent: 'space-around',margin:8}}>
        <Card style={{ width: '90%',  marginStart: 2,backgroundColor:colors.primary,borderWidth:0.4,borderColor:colors.e }}>
            <View style={{width:'90%',alignSelf:'center',margin:8,flexDirection:'row'}}>

          <Text style={{ fontSize: 20, color: colors.text, textAlign: 'left',  fontWeight: 'bold', }}> Pranay</Text>
          <Text style={{ fontSize: 14, color: colors.primary, margin:4,  fontWeight: 'bold',backgroundColor:colors.b }}> HOME</Text>

          </View>

<View style={{width:'90%',alignSelf:'center'}}>
          <Text style={{ fontSize: 17, color: colors.text,  }}> Rednam Alcarzar, Old Jail RD Junction {'\n'} Ram Nagar , Yellowpages,Near Bakery{'\n'} Visakhapatnam, Andhra Pradesh - 530002 {'\n'} 9876546789 </Text>
          </View>

          <View style={{flexDirection:'row',justifyContent:'space-evenly'}}>
<Button textColor={colors.primary} buttonColor={colors.e} labelStyle={{ fontSize: 15, }} style={{ width: '25%', height: 40, borderColor: 'white', justifyContent: "center", alignSelf: 'center', margin: 9 }}onPress={()=>navigation.navigate('Addressadd')} > EDIT</Button >
<Button textColor={colors.primary} buttonColor={'red'} labelStyle={{ fontSize: 15, }} style={{ width: '25%', height: 40, borderColor: 'white', justifyContent: "center", alignSelf: 'center', margin: 9 }} > Delete</Button >

</View>
        </Card>
      </View>






<Button style={{width:'66%',height:47,backgroundColor:colors.primary,alignSelf:'center',borderColor:colors.e,borderWidth:1,margin:10}} labelStyle={{color:colors.e,fontSize:17,padding:3}}onPress={()=>navigation.navigate('Addressadd')}>+ Add Delivery Address
        </Button> 
        </View>
    )
}