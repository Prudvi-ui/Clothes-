import { View, Text,StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { useTheme, Card,Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { Dropdown } from 'react-native-element-dropdown';
import  { useState, useEffect } from 'react';

export default function Address({ navigation }) {
  const [teacherRolevalue, setteacherRolevalue] = useState([]);
    const data = [
        { label: '08:00AM-09:00AM', value: '1' },
        { label: '09:00AM-10:00AM', value: '2' },
        { label: '10:00AM-11:00AM', value: '3' },
        { label: '11:00AM-12:00PM', value: '4' },
        { label: '01:00PM-02:00PM', value: '5' },

    ];
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor:colors.primary}}>

     

<Text style={{ fontSize: 17, color: colors.e, marginStart:22, marginTop: 10,fontWeight:'600' }}> Delivery Address </Text>



      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop:5,bottom:10}}>
        <Card style={{ width: '97%', height: 160, marginTop: 20, marginStart: 2,backgroundColor:colors.primary }}>
          <Text style={{ fontSize: 20, color: colors.text, textAlign: 'left', marginTop: 10, fontWeight: 'bold', marginStart:22 }}> Pranay</Text>
          <Text style={{ fontSize: 12, color: colors.g, textAlign: 'left', position:'absolute',top:15,left:76, fontWeight: 'bold', marginStart:22}}> -HOME  </Text>
          <Text style={{ fontSize: 17, color: colors.text, marginStart:22, marginTop: 10 }}> Rednam Alcarzar, Old Jail RD Junction {'\n'} Ram Nagar , Yellowpages,Near Bakery{'\n'} Visakhapatnam, Andhra Pradesh - 530002 {'\n'} </Text>
          <Text style={{ fontSize: 17, color: colors.text, marginStart:25, marginTop: -10 }}>9876543210</Text>
        </Card>
      </View>
      <Text style={{ fontSize: 17, color: colors.text, textAlign: 'left', margin:9, fontWeight: 'bold',  }}> Select Delivery Slot</Text>

      <View>
                        <Dropdown
                              style={[styles.dropdown,{borderBottomColor: colors.text,borderColor: colors.text  }]}
                              placeholderStyle={[styles.placeholderStyle,{color: colors.text}]}
                              selectedTextStyle={[styles.selectedTextStyle,{color:  colors.text}]}
                                
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={data}
                            search

                            maxHeight={400}
                            labelField="label"
                            valueField="value"
                            placeholder="Select Slot"
                            searchPlaceholder="Search..."
                            value={teacherRolevalue}
                            onChange={item => {
                                setteacherRolevalue(item.value);
                            }}
                            
                        />
                    </View>
       

                    <Text style={{ fontSize: 17, color: colors.text, textAlign: 'left', margin:9, fontWeight: 'bold',  }}> Summary</Text>



                    <Card style={{ width: '90%', height: 150, alignSelf: 'center', backgroundColor: colors.primary, borderWidth: 0.3 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7 }}>Sub Total</Text>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7 }}>₹450</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7 }}>Discount & Coupon</Text>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7 }}>- ₹10</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7 }}>Delivery Fee</Text>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7 }}>Free</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7, fontWeight: '700' }}>Total</Text>
            <Text style={{ fontSize: 16, color: colors.text, margin: 7, marginTop: 7, fontWeight: '700' }}>₹440</Text>
          </View>
        </Card>

<TouchableOpacity>

      <Button contentStyle={{ flexDirection: 'row' }} buttonColor={"black"} labelStyle={{ fontSize: 20, fontWeight: 'bold', color:colors.primary }} style={{ width: '65%', height: 50, borderColor:colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius:5, marginTop:20,marginBottom:30 }}onPress={()=>navigation.navigate('Payment')}>NEXT</Button >
      </TouchableOpacity>

    </View>
  )
}
const styles = StyleSheet.create({

  dropdown: {

      width: '87%',
      borderBottomColor: 'black',
      borderBottomWidth: 0.5,
      borderColor: 'black',
      borderWidth: 1,
      justifyContent: 'center',
      alignSelf: 'center',
      height: 57,
      marginTop: 20
  },
 
  placeholderStyle: {
      fontSize: 16,
      height: 20,
      color: 'black',
      alignSelf: 'center',
      justifyContent: 'center',margin:6
  },
  selectedTextStyle: {
      fontSize: 16,
      color: '#000000',columnGap:7,margin:7,width:'88%',alignSelf:'center'

  },



  inputSearchStyle: {
      height: 40,
      fontSize: 16,color:'green'
 },
});