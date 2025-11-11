import { View, Text,StyleSheet, TouchableOpacity,Image ,FlatList} from 'react-native'
import React from 'react'
import { useTheme, Card,Button ,SegmentedButtons} from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { Dropdown } from 'react-native-element-dropdown';
import  { useState, useEffect } from 'react';
export default function Wallet(){
const{colors}=useTheme();

const horizontalview = [{ amount:'+100',  status: 'All',name:'Credited for Sharts' ,id:'ID: 1244',date:'2/02/2023, 10:00Am'},{   status: 'Unpaid',name:'Credited for Shirts' ,id:'ID: 12004',date:'5/02/2023, 10:00Am',amount:'+100'},{   status: 'Applied',name:'Credited for Shirts' ,id:'ID: 53214',date:'14/02/2023, 10:00Am',amount:'-50', }]
const apperancce = ({ item }) => {

    return (
      <Card style={{ width: '90%', alignSelf: 'center', backgroundColor: colors.background, marginVertical: 10, padding: 10 }}>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' ,}}>

        <Text style={{ color: colors.text, fontSize: 16, fontWeight: 'bold',  }}>{item.name}</Text>

                <Text style={{ color: colors.text, fontSize: 16, fontWeight: 'bold',  }}>{item.amount}</Text>


        </View>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: 'normal',  }}>{item.id}</Text>

        <Text style={{ color: colors.text, fontSize: 16, fontWeight: 'normal',  }}>{item.date}</Text>

      </Card>

    )
  }

 

    return(
        <View style={{flex:1,backgroundColor:colors.primary,margin:9}}>
<Card style={{width:'92%',height:140,borderColor:colors.e,borderRadius:9,borderWidth:2,alignSelf:'center',backgroundColor:colors.e}}>
    <View style={{flexDirection:'row',width:'43%'}}>

    <View style={{width:'90%',alignSelf:'center'}} >
    <Image source={require("../Image/wal.png")} style={{width:'41%',height:77,margin:8}}></Image>
 </View>


<View style={{margin:10}} >
    <Text style={{fontSize:17,color:colors.primary}}>Available Balance</Text>
    <Text style={{fontSize:26,color:colors.primary,fontWeight:'900',  }}>₹100</Text>
    <View style={{width:'95%',height:2,backgroundColor:colors.primary}}></View>
    <Text style={{fontSize:13,color:colors.primary}}>This Wallet Balance can be used for all your orders</Text>

</View>


</View>

</Card>

<View style={{width:'77%',margin:5,alignSelf:'center'}}>

<Text style={{ color: colors.text, fontSize: 19, fontWeight: 'bold',  }}>Transaction Details</Text>

</View  >
<FlatList data={horizontalview} renderItem={apperancce} horizontal={false} ></FlatList>



        </View>
    )
}
