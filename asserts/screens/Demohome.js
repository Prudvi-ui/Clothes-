import { View, Text, TextBase, FlatList, Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useTheme, TextInput, Card } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Swiper from 'react-native-swiper'

export default function Demohome4({ navigation }) {
    const { colors } = useTheme();
    
    const searchproduct = () => {
        navigation.navigate("Demosearch")
    }
    const product = () => {
        navigation.navigate("Democategorry")
    }
    const productdetails = () => {
        navigation.navigate("Demoproduct")
    }
  

    const DATA = [{ image: require("../Image/moongdal.jpg"), description: 'Pulses' }, { image: require("../Image/Cereals.jpg"), description: 'Cereals' }, { image: require("../Image/Millets.jpg"), description: 'Millets' }, { image: require("../Image/Honey.jpg"), description: 'Honey' }, { image: require("../Image/Paneer.jpg"), description: 'Dairy' }, { image: require("../Image/Beverages.jpeg"), description: 'Beverages' }, { image: require("../Image/Frozen.png"), description: 'Frozen' },]
    const GATA = [{ image: require("../Image/Rice.jpg"), description: 'Rice' }, { image: require("../Image/Wheat1.jpg"), description: 'Wheat' }, { image: require("../Image/Jeera.jpg"), description: 'Spices' }, { image: require("../Image/Ariel.jpg"), description: 'Detergents' },]
    const AATA = [{ image: require("../Image/Rice.jpg"), description: 'Rice' }, { image: require("../Image/Wheat1.jpg"), description: 'Wheat' }, { image: require("../Image/Jeera.jpg"), description: 'Spices' }, { image: require("../Image/Ariel.jpg"), description: 'Detergents' },]
    const BATA = [{ image: require("../Image/moongdal.jpg"), description: 'Pulses' }, { image: require("../Image/Cereals.jpg"), description: 'Cereals' }, { image: require("../Image/Millets.jpg"), description: 'Millets' }, { image: require("../Image/Honey.jpg"), description: 'Honey' }, { image: require("../Image/Paneer.jpg"), description: 'Dairy' }, { image: require("../Image/Beverages.jpeg"), description: 'Beverages' }, { image: require("../Image/Frozen.png"), description: 'Frozen' },]
    const CATA = [{ image: require("../Image/Rice.jpg"), description: 'Rice' }, { image: require("../Image/Wheat1.jpg"), description: 'Wheat' }, { image: require("../Image/Jeera.jpg"), description: 'Spices' }, { image: require("../Image/Ariel.jpg"), description: 'Detergents' },]
    const DDATA = [{ image: require("../Image/Detergents.jpg"), }, { image: require("../Image/Pulses1.png"), }, { image: require("../Image/Oils.jpg"), }, { image: require("../Image/Wheat.jpg"), }, { image: require("../Image/Honey.jpg"), }, { image: require("../Image/Millets.jpg"), }]

    const apperance = (data) => {
        console.log("data : ", data);
        return (
            <TouchableOpacity style={{ width: Dimensions.get('window').width / 4.4, marginTop: 10 }} onPress={product}>
                <Image source={data.item.image} style={{ height: 80, width: 80, marginTop: 10, columnGap: -10, borderRadius: 40, marginStart: 15 }}></Image>
                <Text style={{ color: 'black', justifyContent: 'center', fontSize: 15, marginTop: 10, marginStart: 15, alignSelf: 'center' }}>{data.item.description}</Text>
            </TouchableOpacity>
        )
    }
    const apperancee = (gata) => {
        console.log("data : ", gata);
        return (
            <View style={{ width: Dimensions.get('window').width / 2.3, marginTop: 10 }}>
                <Image source={gata.item.image} style={{ width: "93%", height: 160, alignSelf: 'center', justifyContent: 'center', borderRadius: 18 }}></Image>
                <Text style={{ color: 'black', justifyContent: 'center', fontSize: 15, marginTop: 8, marginStart: 55 }}>{gata.item.description}</Text>
            </View>
        )
    }
    const apperanceee = (aata) => {
        console.log("data : ", aata);
        return (
            <View style={{ width: Dimensions.get('window').width / 2.1, marginTop: 10 }}>
                <Image source={aata.item.image} style={{ width: "93%", height: 160, alignSelf: 'center', justifyContent: 'center', borderRadius: 18 }}></Image>
                <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 15, marginTop: -2, marginStart: 55, padding: 4, }}>{aata.item.description}</Text>
            </View>
        )
    }
    const apperancce = (bata) => {
        console.log("data : ", bata);
        return (
            <View style={{  marginTop: 30 }}>
                <Image source={bata.item.image} style={{ width: "93%", height: 160, alignSelf: 'center', justifyContent: 'center', borderRadius: 18 }}></Image>
                <Text style={{ color: 'black', justifyContent: 'center', fontSize: 15, marginTop: -2, marginStart: 55, padding: 4 }}>{bata.item.description}</Text>
            </View>
        )
    }
    const apperanccce = (cata) => {
        console.log("data : ", cata);
        return (
            <View style={{ width: Dimensions.get('window').width / 2.1, marginTop: 10 }}>
                <Card style={{ width: '93%', height: 170, alignSelf: 'center', justifyContent: 'center', marginTop: 10, borderRadius: 20, backgroundColor: 'brown' }}>
                    <Image source={cata.item.image} style={{ width: "94%", height: 125, alignSelf: 'center', justifyContent: 'center', borderRadius: 18, marginTop: -3 }}></Image>
                    <Text style={{ color: colors.d, justifyContent: 'center', fontSize: 18, marginTop: 8, marginStart: 55, fontWeight: 'bold' }}>{cata.item.description}</Text>
                </Card>
            </View>
        )
    }
    const apperanncce = (ddata) => {
        console.log("data : ", ddata);

        return (
            // <TouchableOpacity style={{ width: Dimensions.get('window').width / 2.3, justifyContent: 'space-evenly', height: 190,alignSelf:'center' }} onPress={productdetails}>
            //     <Image source={ddata.item.image} style={{ gap: 20, width: "93%", height: 160, alignSelf: 'center', borderRadius: 18, }}></Image>
            // </TouchableOpacity>

            <View style={{ width: Dimensions.get('window').width / 2.1, marginTop: 10 }}>
                <Card style={{ width: '93%', height: 170, alignSelf: 'center', justifyContent: 'center', marginTop: 10, borderRadius: 20, backgroundColor: 'brown' }}>
                    <Image source={ddata.item.image} style={{ gap: 20, width: "93%", height: 160, alignSelf: 'center', borderRadius: 18, }}></Image>
                    <Text style={{ color: colors.d, justifyContent: 'center', fontSize: 18, marginTop: 8, marginStart: 55, fontWeight: 'bold' }}>{ddata.item.description}</Text>
                </Card>
            </View>
        )
    }


    return (
        <SafeAreaView>
            <ScrollView>
            <View style={{ flex: 1, backgroundColor: colors.primary}}>

<View style={{ width: '95%', height: 40, justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.g, padding: 1, marginHorizontal: 30, marginTop: 30, borderRadius: 10 }}>
    <TextInput left={<TextInput.Icon icon={"magnify"} size={24}></TextInput.Icon>} textAlign='left' textColor={colors.text} placeholderTextColor={colors.g} textContentType='name' activeUnderlineColor='transparent' underlineColor='transparent' placeholder='Type product name to search' style={{ fontSize: 14, width: '100%', height: 40, backgroundColor: 'transparent', borderRadius: 5, padding: 5, justifyContent: 'center', alignSelf: 'center' }} ></TextInput>
</View>

<View style={{  flexDirection: 'row', }}>
    <Icon name='map-marker' color={colors.primary} size={24} style={{ marginStart: 10, width: '10%', height: 40, borderRadius: 5, marginTop: 15 }} />
    <Text style={{ marginTop: 15, fontSize: 15, color: colors.text }}>Delivering to </Text>
    <Text style={{ marginTop: 15, fontSize: 15, color: colors.text, marginStart: 3, fontWeight: 'bold' }}>Visakhapatnam (Urban)- 530001    </Text>
</View>
<View>

<FlatList data={DATA} renderItem={apperance} showsHorizontalScrollIndicator={false} horizontal={true}  style={{ margin: 1 }}></FlatList>
</View>

<View style={{ height: 300, width: '97%', marginTop: 14, marginStart: 8 }}>


    <Swiper style={{ height: 220 }} dotStyle={{ width: 14, marginTop: -44 }} activeDotColor={'#4A1259'} activeDotStyle={{ width: 13, marginTop: -44 }} dotColor={'#D9D9D9'} showsButtons={false} loop={true} autoplayTimeout={2.0} autoplay={true}>

        <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
            <Image source={require("../Image/Pulses1.png")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
        </View>

        <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
            <Image source={require("../Image/Wheat.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
        </View>

        <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
            <Image source={require("../Image/Oils.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
        </View>

        <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
            <Image source={require("../Image/Detergents.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
        </View>
    </Swiper>

</View>


<View style={{margin:9,alignSelf:'center'}}>

<Text style={{ fontSize: 20, color: colors.k, fontWeight: 'bold',  marginStart: 7 }}>Suggested Products</Text>
<FlatList data={DDATA} renderItem={apperanncce} numColumns={2} showsHorizontalScrollIndicator={false} style={{ columnGap: 10, }}></FlatList>
</View>

<View>
<FlatList data={GATA} renderItem={apperance} showsHorizontalScrollIndicator={false} horizontal={true}  style={{ margin: 1 }}></FlatList>
</View>

</View>

</ScrollView>
  </SafeAreaView>
   
          
    )
}


