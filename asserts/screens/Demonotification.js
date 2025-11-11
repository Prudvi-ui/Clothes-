import { View, Text,FlatList,Dimensions } from 'react-native'
import React from 'react'
import { useTheme,Card } from 'react-native-paper'
import { Colors } from 'react-native/Libraries/NewAppScreen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

export default function Foodnotification({navigation}) {
    const { colors } = useTheme();
    const horizontalview = [{ number: '01', name: 'Special Offer on Groceries Up To 70% Off', day: '2days ago' }, { number: '02', name: 'A new Order has been received to you', day: '3days ago' }, { number: '03', name: 'Get 50% off on Diwali Special offer', day: '4days ago' },]
    const apperancce =(data)=> {
        console.log("data : ", data);
        return (
            <View style={{margin:9}}>

            <Card style={{ width: '100%',  borderRadius: 10, backgroundColor: colors.primary,borderColor:colors.elevation,borderWidth:0.4 ,}} >

<View style={{flexDirection:'row',width:'90%'}}>


<View>

            <Card style={{ width: 43, height: 43, backgroundColor:colors.b,borderRadius:44,margin:6}} onPress={() => { navigation.goBack() }} >

            <Icon name='bell-outline' color={colors.primary} size={20} style={{  borderRadius: 18, alignSelf:'center',margin:8 }} onPress={() => { navigation.goBack() }} />

                 </Card>
                 </View>

<View style={{width:'88%',alignSelf:'center'}}>
<Text style={{ fontSize: 17, color: colors.text,  fontWeight: 'bold' }}>{data.item.name}  </Text>
<Text style={{ fontSize: 14, color: colors.text,   }}>{data.item.day}  </Text>

</View>

</View>


            </Card>
            </View>

        )

    }
    return (
        <View style={{ flex: 1, backgroundColor: colors.primary }}>

            {/* <View style={{ flexDirection: 'row', width: '100%', height: 50, backgroundColor: colors.primary }}>
                <Icon name='arrow-left' color={colors.text} size={23} style={{ width: 36, height: 36, borderRadius: 18, marginTop: 11, marginStart: 14 }} onPress={() => { navigation.goBack() }} />
                <Text style={{ fontSize: 20, color: colors.text, marginStart: 5, marginTop: 10, fontWeight: 'bold' }}>Notifications</Text>
            </View>


            <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: 20 }}>
                <Text style={{ fontSize: 16, color: colors.text, fontWeight: 'bold' }}>Today</Text>
            </View>

            <View style={{ backgroundColor: '#97D2C7', width: '94%', height: 90, marginStart: 15, borderRadius: 10, flexDirection: 'row' }}>
                <Icon name='brightness-percent' color={colors.r} size={24} style={{ position: 'absolute', top: 10, left: 15, zIndex: 10, width: 36, height: 36, backgroundColor: '#ffffff90', borderRadius: 10, justifyContent: 'center', textAlign: 'center', textAlignVertical: 'center' }} />

                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                    <View>
                        <Text style={{ color: colors.text, fontSize: 20, marginTop: 10, marginStart: 55, fontWeight: 'bold' }}>Cashback 10%</Text>

                        <View style={{ flexDirection: 'row' }}>
                            <Text style={{ marginStart: 55 }}>Get 10% cashback for next top up</Text>
                        </View>


                    </View>

                </View>




            </View> */}

<FlatList data={horizontalview} renderItem={apperancce} horizontal={false} style={{ margin: 9, columnGap: 5 }}></FlatList>

        </View>
    )
}





