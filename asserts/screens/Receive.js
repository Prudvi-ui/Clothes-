import { View, Text,StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import { useTheme, Card,Button } from 'react-native-paper'
export default function Demoinvoice({navigation}){
    const{colors}=useTheme();

    const horizontal=[{id:'Order ID:1434',price:'Total Price: Rs.230',type:'Delivery Type: Cash',time:'Time slot: 25 jan 2024,  09:00Am-10Am'},{id:'Order ID:1294',price:'Total Price: Rs.230',type:'Delivery Type: Cash',time:'Time slot: 25 jan 2024,  09:00Am-10Am'}]
    const apperance=(data)=>{
        console.log("data:",data)

        return(
          
            <View style={{flex:1,backgroundColor:colors.primary,margin:8}}>
    <Card style={{width:'88%',alignSelf:'center',height:120}}>
    <View style={{width:'87%',alignSelf:'center'}}>
    <Text style={{ color: colors.e, fontSize: 19,margin:2,top:4,fontWeight:'800' }} > {data.item.id} </Text>
    <Text style={{ color: colors.text, fontSize: 16,marginTop:5,fontWeight:'500' }} >{data.item.price}</Text>
    <Text style={{ color: colors.text, fontSize: 16,fontWeight:'500' }} >{data.item.type}</Text>
    <Text style={{ color: colors.text, fontSize: 16,fontWeight:'500' }} >{data.item.time}</Text>
    
    </View>

   
    
    
    
    
    
    </Card>
     
            </View>

        )


    }

  return(
    <View style={{flex:1,backgroundColor:colors.primary}}>
<FlatList data={horizontal} renderItem={apperance}>

</FlatList>
    </View>
  )
}