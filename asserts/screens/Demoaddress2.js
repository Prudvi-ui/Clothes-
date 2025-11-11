import { View, Text } from 'react-native'
import React from 'react'
import { useTheme, Card } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

export default function Demoaddress2({ navigation }) {

  const { colors } = useTheme();
  const abc = () => {
    navigation.navigate("Demoaddress")
  }
  return (
    <View style={{ flex: 1, backgroundColor: '#E6E6E6'}}>

      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <Card style={{ width: '97%', height: 120, marginTop: 20, marginStart: 2 }}>
          <Text style={{ fontSize: 17, color: colors.b,  marginTop: 40,marginStart:40 }}>Add a new address</Text>
        </Card>
      </View>

      <Icon name='plus' color={colors.text} size={24} style={{ marginTop:-77, marginStart:13}} onPress={abc}></Icon>

      <Text style={{ fontSize: 13, color: colors.g, marginStart:10, marginTop: 90 }}>1 SAVED ADDRESS</Text>


      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop:5,bottom:10}}>
        <Card style={{ width: '97%', height: 160, marginTop: 20, marginStart: 2,backgroundColor:colors.primary }}>
          <Text style={{ fontSize: 20, color: colors.text, textAlign: 'left', marginTop: 10, fontWeight: 'bold', marginStart:22 }}> Pranay</Text>
          <Text style={{ fontSize: 12, color: colors.g, textAlign: 'left', position:'absolute',top:15,left:76, fontWeight: 'bold', marginStart:22}}> -HOME  </Text>
          <Text style={{ fontSize: 17, color: colors.text, marginStart:22, marginTop: 10 }}> Rednam Alcarzar, Old Jail RD Junction {'\n'} Ram Nagar , Yellowpages,Near Bakery{'\n'} Visakhapatnam, Andhra Pradesh - 530002 {'\n'} </Text>
          <Text style={{ fontSize: 17, color: colors.text, marginStart:25, marginTop: -10 }}>9876543210</Text>
        </Card>
      </View>




    </View>
  )
}