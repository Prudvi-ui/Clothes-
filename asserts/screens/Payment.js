
import { View, Text, TextBase, FlatList, Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useTheme, TextInput, Card, Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Swiper from 'react-native-swiper'

export default function Payment({navigation}) {
    const{colors}=useTheme();
  return (
    <View style={{flex:1,backgroundColor:colors.primary}}>
                        <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 17, margin:9, fontWeight: 'bold' }}>Payment Options</Text>

<TouchableOpacity>

     <View style={{width:'88%',height:70,backgroundColor:colors.primary,borderColor:colors.text,borderWidth:0.4,alignSelf:'center',flexDirection:'row',}}>
     <Image source={require("../Image/pay2.jpg")} style={{ height: 41, width: '11%',  margin: 11,bottom:1 }}></Image>
     <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold' ,marginTop:14}}>Phone Pay</Text>

     </View>
     </TouchableOpacity>

     <TouchableOpacity>

     <View style={{width:'88%',height:70,backgroundColor:colors.primary,borderColor:colors.text,borderWidth:0.4,alignSelf:'center',flexDirection:'row',margin:9}}>
     <Image source={require("../Image/visaa.png")} style={{ height: 41, width: '11%',  margin: 11,bottom:1 }}></Image>
     <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold' ,marginTop:17}}>Visa Card</Text>

     </View>
    
     </TouchableOpacity>

     <TouchableOpacity>

     <View style={{width:'88%',height:70,backgroundColor:colors.primary,borderColor:colors.text,borderWidth:0.3,alignSelf:'center',flexDirection:'row',margin:9}}>
     <Image source={require("../Image/master.png")} style={{ height: 41, width: '11%',  margin: 11,bottom:1 }}></Image>
     <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold' ,marginTop:17}}>Master Card</Text>

     </View>
     </TouchableOpacity>

     <TouchableOpacity onPress={()=>navigation.navigate('Success')}>

     <View style={{width:'88%',height:70,backgroundColor:colors.primary,borderColor:colors.text,borderWidth:0.4,alignSelf:'center',flexDirection:'row',margin:9}}>
     <Image source={require("../Image/cash.jpg")} style={{ height: 40, width: '11%',  margin: 11,bottom:1}}></Image>
     <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold' ,marginTop:17}}>Cash On Delivery</Text>

     </View>
     </TouchableOpacity>

     <TouchableOpacity>

     <View style={{width:'88%',height:70,backgroundColor:colors.primary,borderColor:colors.text,borderWidth:0.4,alignSelf:'center',flexDirection:'row',margin:9,}}>
     <Image source={require("../Image/net.png")} style={{ height: 41, width: '11%',  margin: 11,bottom:1 }}></Image>
     <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold' ,marginTop:17}}>Net Banking</Text>

     </View>
     </TouchableOpacity>

     <TouchableOpacity>

    
      </TouchableOpacity>

    </View>
  )
}
