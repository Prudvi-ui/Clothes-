// import { View, Text,StyleSheet, TouchableOpacity } from 'react-native'
// import React from 'react'
// import { useTheme, Card,Button } from 'react-native-paper'
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
// import { Dropdown } from 'react-native-element-dropdown';
// import  { useState, useEffect } from 'react';


// export default function Demoprofile({navigation}){
// const{colors}=useTheme();
// return(


//     <View style={{flex:1,backgroundColor:colors.primary}}>








// <TouchableOpacity style={{}}>

// <Card style={{width:'88%',height:62,alignSelf:'center',borderColor:colors.e,borderWidth:0.8,margin:9,backgroundColor:colors.primary}}onPress={()=>navigation.navigate('Profile')}>
//     <View style={{flexDirection:'row',}}>

// <Icon name='account-circle' color={colors.text} size={33} style={{ width: 36, height: 36, borderRadius: 18,marginTop:11,marginStart:14 }} />
// <Text style={{ color: colors.text, fontSize: 17,alignSelf:'center',justifyContent:'center',margin:9,top:4 }} >My Profile</Text>
// </View>
 


// </Card>
// </TouchableOpacity>

// <TouchableOpacity style={{}}>

// <Card style={{width:'88%',height:62,alignSelf:'center',borderColor:colors.e,borderWidth:0.8,margin:9,backgroundColor:colors.primary}}onPress={()=>navigation.navigate('Orders')}>
//     <View style={{flexDirection:'row',}}>

// <Icon name='store-plus' color={colors.text} size={33} style={{ width: 36, height: 36, borderRadius: 18,marginTop:11,marginStart:14 }} />
// <Text style={{ color: colors.text, fontSize: 17,alignSelf:'center',justifyContent:'center',margin:9,top:4 }} >Orders</Text>
// </View>
 


// </Card>
// </TouchableOpacity>

// <TouchableOpacity >

// <Card style={{width:'88%',height:62,alignSelf:'center',borderColor:colors.e,borderWidth:0.8,margin:9,backgroundColor:colors.primary}}onPress={()=>navigation.navigate('Demoinvoice')}>
//     <View style={{flexDirection:'row',}}>

// <Icon name='city' color={colors.text} size={33} style={{ width: 36, height: 36, borderRadius: 18,marginTop:11,marginStart:14 }} />
// <Text style={{ color: colors.text, fontSize: 17,alignSelf:'center',justifyContent:'center',margin:9,top:4 }} >My Address</Text>
// </View>
 


// </Card>
// </TouchableOpacity>

// <TouchableOpacity >

// <Card style={{width:'88%',height:62,alignSelf:'center',borderColor:colors.e,borderWidth:0.8,margin:9,backgroundColor:colors.primary}}onPress={()=>navigation.navigate('Demonotification')}>
//     <View style={{flexDirection:'row',}}>

// <Icon name='bell-ring' color={colors.text} size={33} style={{ width: 36, height: 36, borderRadius: 18,marginTop:11,marginStart:14 }} />
// <Text style={{ color: colors.text, fontSize: 17,alignSelf:'center',justifyContent:'center',margin:9,top:4 }} >Notification</Text>
// </View>
 


// </Card>
// </TouchableOpacity>


// <TouchableOpacity >

// <Card style={{width:'88%',height:62,alignSelf:'center',borderColor:colors.e,borderWidth:0.8,margin:9,backgroundColor:colors.primary}}onPress={()=>navigation.navigate('Wallet')}>
//     <View style={{flexDirection:'row',}}>

// <Icon name='wallet-plus' color={colors.text} size={33} style={{ width: 36, height: 36, borderRadius: 18,marginTop:11,marginStart:14 }} />
// <Text style={{ color: colors.text, fontSize: 17,alignSelf:'center',justifyContent:'center',margin:9,top:4 }} >My Wallet</Text>
// </View>
 


// </Card>
// </TouchableOpacity>

// <TouchableOpacity >

// <Card style={{width:'88%',height:62,alignSelf:'center',borderColor:colors.a,borderWidth:0.8,margin:9,backgroundColor:colors.primary}}>
//     <View style={{flexDirection:'row',}}>

// <Icon name='logout-variant' color={colors.a} size={33} style={{ width: 36, height: 36, borderRadius: 18,marginTop:11,marginStart:14 }} onPress={()=>{navigation.goBack()}}/>
// <Text style={{ color: colors.a, fontSize: 17,alignSelf:'center',justifyContent:'center',margin:9,top:4 }} >Signout</Text>
// </View>
 


// </Card>
// </TouchableOpacity>




//     </View>
// )

// }



import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTheme, Card, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Demoprofile({ navigation }) {
  const { colors } = useTheme();

  const handleSignout = () => {
    Alert.alert(
      'Confirm Signout',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Signout Cancelled'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => navigation.navigate('Demologin'),
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <TouchableOpacity>
        <Card
          style={{
            width: '88%',
            height: 62,
            alignSelf: 'center',
            borderColor: colors.e,
            borderWidth: 0.8,
            margin: 9,
            backgroundColor: colors.primary,
          }}
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={{ flexDirection: 'row' }}>
            <Icon
              name='account-circle'
              color={colors.text}
              size={33}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                marginTop: 11,
                marginStart: 14,
              }}
            />
            <Text
              style={{
                color: colors.text,
                fontSize: 17,
                alignSelf: 'center',
                justifyContent: 'center',
                margin: 9,
                top: 4,
              }}
            >
              My Profile
            </Text>
          </View>
        </Card>
      </TouchableOpacity>

      <TouchableOpacity>
        <Card
          style={{
            width: '88%',
            height: 62,
            alignSelf: 'center',
            borderColor: colors.e,
            borderWidth: 0.8,
            margin: 9,
            backgroundColor: colors.primary,
          }}
          onPress={() => navigation.navigate('Orders')}
        >
          <View style={{ flexDirection: 'row' }}>
            <Icon
              name='store-plus'
              color={colors.text}
              size={33}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                marginTop: 11,
                marginStart: 14,
              }}
            />
            <Text
              style={{
                color: colors.text,
                fontSize: 17,
                alignSelf: 'center',
                justifyContent: 'center',
                margin: 9,
                top: 4,
              }}
            >
              Orders
            </Text>
          </View>
        </Card>
      </TouchableOpacity>

      <TouchableOpacity>
        <Card
          style={{
            width: '88%',
            height: 62,
            alignSelf: 'center',
            borderColor: colors.e,
            borderWidth: 0.8,
            margin: 9,
            backgroundColor: colors.primary,
          }}
          onPress={() => navigation.navigate('Demoinvoice')}
        >
          <View style={{ flexDirection: 'row' }}>
            <Icon
              name='city'
              color={colors.text}
              size={33}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                marginTop: 11,
                marginStart: 14,
              }}
            />
            <Text
              style={{
                color: colors.text,
                fontSize: 17,
                alignSelf: 'center',
                justifyContent: 'center',
                margin: 9,
                top: 4,
              }}
            >
              My Address
            </Text>
          </View>
        </Card>
      </TouchableOpacity>

      {/* <TouchableOpacity>
        <Card
          style={{
            width: '88%',
            height: 62,
            alignSelf: 'center',
            borderColor: colors.e,
            borderWidth: 0.8,
            margin: 9,
            backgroundColor: colors.primary,
          }}
          onPress={() => navigation.navigate('Demonotification')}
        >
          <View style={{ flexDirection: 'row' }}>
            <Icon
              name='bell-ring'
              color={colors.text}
              size={33}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                marginTop: 11,
                marginStart: 14,
              }}
            />
            <Text
              style={{
                color: colors.text,
                fontSize: 17,
                alignSelf: 'center',
                justifyContent: 'center',
                margin: 9,
                top: 4,
              }}
            >
              Notification
            </Text>
          </View>
        </Card>
      </TouchableOpacity>

      <TouchableOpacity>
        <Card
          style={{
            width: '88%',
            height: 62,
            alignSelf: 'center',
            borderColor: colors.e,
            borderWidth: 0.8,
            margin: 9,
            backgroundColor: colors.primary,
          }}
          onPress={() => navigation.navigate('Wallet')}
        >
          <View style={{ flexDirection: 'row' }}>
            <Icon
              name='wallet-plus'
              color={colors.text}
              size={33}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                marginTop: 11,
                marginStart: 14,
              }}
            />
            <Text
              style={{
                color: colors.text,
                fontSize: 17,
                alignSelf: 'center',
                justifyContent: 'center',
                margin: 9,
                top: 4,
              }}
            >
              My Wallet
            </Text>
          </View>
        </Card>
      </TouchableOpacity> */}

      <TouchableOpacity>
        <Card
          style={{
            width: '88%',
            height: 62,
            alignSelf: 'center',
            borderColor: colors.a,
            borderWidth: 0.8,
            margin: 9,
            backgroundColor: colors.primary,
          }}
          onPress={handleSignout}

        >
          <View style={{ flexDirection: 'row' }}>
            <Icon
              name='logout-variant'
              color={colors.a}
              size={33}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                marginTop: 11,
                marginStart: 14,
              }}
            />
            <Text
              style={{
                color: colors.a,
                fontSize: 17,
                alignSelf: 'center',
                justifyContent: 'center',
                margin: 9,
                top: 4,
              }}
            >
              Signout
            </Text>
          </View>
        </Card>
      </TouchableOpacity>
    </View>
  );
}
