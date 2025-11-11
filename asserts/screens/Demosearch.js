import { View, Text, ScrollView, Image, FlatList, Dimensions, TouchableOpacity } from 'react-native'
import React from 'react'
import { useTheme ,TextInput} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

export default function Foodcategory({navigation}) {
    const { colors } = useTheme();
    const productdetails= () => {
        navigation.navigate("Demoproduct")
    }
   
    const DATA = [{ image: require("../Image/moongdal.jpg"), description: 'Pulses' }, { image: require("../Image/Cereals.jpg"), description: 'Cereals' }, { image: require("../Image/Millets.jpg"), description: 'Millets' }, { image: require("../Image/Honey.jpg"), description: 'Honey' }, { image: require("../Image/Paneer.jpg"), description: 'Dairy' }, { image: require("../Image/Beverages.jpeg"), description: 'Beverages' }, { image: require("../Image/Frozen.png"), description: 'Frozen' },{ image: require("../Image/moongdal.jpg"), description: 'Pulses' }, { image: require("../Image/Millets.jpg"), description: 'Millets' },]

    
    const apperance = (data) => {
        console.log("data : ", data);
        return (
            <TouchableOpacity style={{ width: Dimensions.get('window').width / 3.3, marginTop: 6 }}onPress={productdetails} >
                <Image source={data.item.image} style={{ height: 80, width: 80, marginTop: 10, columnGap: 10, borderRadius: 40, marginStart: 40 }}></Image>
                <Text style={{ color: 'black', textAlign: 'center', fontSize: 13, marginTop: 10, marginStart: 33 }}>{data.item.description}</Text>
            </TouchableOpacity>
        )
    }
   
    return (

        <ScrollView>

            <View style={{ flex: 1,  backgroundColor: '#F1F1F1' }}>

             
            <View style={{ width: '95%', height: 40, justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.g, padding: 1, marginHorizontal: 30, marginTop: 30, borderRadius: 10 }}>
                    <TextInput left={<TextInput.Icon icon={"magnify"} size={24}></TextInput.Icon>} right={<TextInput.Icon icon={"arrow-right"} size={24} ></TextInput.Icon>} textAlign='left' textColor={colors.text} placeholderTextColor={colors.g} textContentType='name' activeUnderlineColor='transparent' underlineColor='transparent' placeholder='Type product name to search' style={{ fontSize: 14, width: '100%', height: 40, backgroundColor: 'transparent', borderRadius: 5, padding: 5, justifyContent: 'center', alignSelf: 'center' }} ></TextInput>
                </View>
               

                <FlatList data={DATA} renderItem={apperance}  showsHorizontalScrollIndicator={false} horizontal={false} numColumns={3}  style={{ margin: 1 }}></FlatList>
                <Text style={{ color: 'black', justifyContent: 'center', fontSize: 15, marginTop:1,marginStart:10 ,fontWeight:'bold'}}></Text>

        
            </View>
        </ScrollView>
    )
}







