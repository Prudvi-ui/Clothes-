import { View, Text, Image, FlatList, TouchableOpacity, Dimensions, ScrollView } from 'react-native'
import React from 'react'
import { useTheme, Card, Button,} from 'react-native-paper'

export default function Foodordersdetails({ navigation }) {
    const { colors } = useTheme();
    const orders = () => {
        navigation.navigate("Demoinvoice")
    }
    const addtocartpage = () => {
        navigation.navigate("Demoinvoice")
    }

    const DATA = [{ image: require("../Image/A1.png"), title: "Cheese", name: "Frozen Cheese", numbers: "07", month: "Jan11" }, { image: require("../Image/Card5.jpg"), title: "Rice Bag", name: "Food", numbers: "08", month: "Jan12" }, { image: require("../Image/Card6.jpg"), title: "Honey", name: "Protein", numbers: "05", month: "Jan13" },]
    const apperance = (data) => {
        console.log("data : ", data);

        return (
            <View style={{}}>

                <Card style={{ margin:10,height:100}} onPress={orders}>

                    <View style={{flexDirection:'row',justifyContent:'space-between'}}>

                        <View style={{justifyContent:'center'}}> 

                            <Text style={{ color: colors.text, fontSize: 18, marginTop: 20, marginStart: 16, fontWeight: 'bold' }} onPress={addtocartpage} >{data.item.title}</Text>

                            <View style={{ flexDirection: 'row', marginTop: 5 }}>
                                <Text style={{ marginStart: 15, color: colors.text , fontSize: 12 }}>{data.item.name}</Text>
                            </View>

                            <View style={{ flexDirection: 'row', marginTop: 5 }}>
                                <Text style={{ marginStart: 16, color: colors.text }}>{data.item.numbers} Items</Text>
                            </View>

                        </View>

                        <View style={{justifyContent:'center'}}>

                            <Text style={{ textAlign: 'right', color: colors.text, marginTop: 20, marginHorizontal: 10 }}>{data.item.month}</Text>

                            <View style={{ backgroundColor: colors.text, marginTop: 20, width: 80, height: 20, marginStart: 58 }}>
                                <Text style={{ color: colors.primary, marginTop: 2, fontSize: 12, textAlignVertical: 'center', justifyContent: 'center', textAlign: 'center' ,fontWeight:'bold'}} >Reorder</Text>
                            </View>

                        </View>
                    </View>
                </Card>

            </View>

        )
    }

    return (

        <ScrollView>

            <View style={{ flex: 1, backgroundColor: colors.primary }}>
             
                <Text style={{ color: colors.text, fontSize: 18, fontWeight: 'bold', marginStart: 20, marginTop: 20 }}>This  Month</Text>


                <FlatList data={DATA} renderItem={apperance} showsHorizontalScrollIndicator={false} horizontal={false} style={{ margin: 1 }}></FlatList>

                <Text style={{ color: colors.text, fontSize: 18, fontWeight: 'bold', marginStart: 20, marginTop: 20 }}>Previous Month</Text>

                <FlatList data={DATA} renderItem={apperance} showsHorizontalScrollIndicator={false} horizontal={false} style={{ margin: 1 }}></FlatList>


             


            </View>
        </ScrollView>
    )
}



