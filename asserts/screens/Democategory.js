import { View, Text, ScrollView, Image, FlatList, Dimensions, TouchableOpacity, SafeAreaView } from 'react-native';
import React from 'react';
import { useTheme, Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Foodcategory({ navigation }) {
    const { colors } = useTheme();
    const screenWidth = Dimensions.get('window').width;

    // const DATA = [
    //     { image: require("../Image/Menscloths.png"), description: 'Mens clothes', bid: 'BrandID1' },
    //     { image: require("../Image/Womencloths.png"), description: 'Womens clothes ', bid: 'BrandID2' },
    //     { image: require("../Image/Kidscloths.png"), description: 'Kids Cloths', bid: 'BrandID9' },
    //     { image: require("../Image/MensFootwear.png"), description: 'Mens FootWears', bid: 'BrandID4' },
    //     { image: require("../Image/Womensfootwear.png"), description: 'Womens FootWears ', bid: 'BrandID5' },
    //     { image: require("../Image/Accessories.png"), description: 'Accessories', bid: 'BrandID6' },
    //     { image: require("../Image/MensEssentials.png"), description: 'Mens Essentials', bid: 'BrandID7' },
    //     { image: require("../Image/WomenEssentials.png"), description: 'Womens Essentials', bid: 'BrandID8' },
        
    // ];

    const DATA1 = [
    { image: require("../Image/1.png"), description: 'ALLEN SOLLY',bid:'BrandID1'},
    { image: require("../Image/2.png"), description: 'CK ',bid:'BrandID2' },
    { image: require("../Image/3.png"), description: 'adidas' ,bid:'BrandID3'},
    { image: require("../Image/5.png"), description: 'Lee',bid:'BrandID4' },
    { image: require("../Image/6.png"), description: 'max',bid:'BrandID5' },
    { image: require("../Image/7.png"), description: 'NIKE',bid:'BrandID6' },
    { image: require("../Image/8.png"), description: 'aurelia' ,bid:'BrandID7'},
    { image: require("../Image/9.png"), description: 'PARK AVENUE',bid:'BrandID8' },
    { image: require("../Image/10.png"), description: 'PUMA' ,bid:'BrandID9'},
    { image: require("../Image/11.png"), description: 'Reebok',bid:'BrandID10' },
    { image: require("../Image/12.png"), description: 'fastrack',bid:'BrandID11' },
    { image: require("../Image/13.png"), description: 'Fabindia' ,bid:'BrandID12'}
    ];

    const apperance = ({ item }) => {
        return (
            <Card
                style={{ width: screenWidth / 2 - 20, margin: 5, borderRadius: 10, backgroundColor: 'white' }}
                onPress={() => navigation.navigate('Categorylist', { bid: item.bid })} // Pass bid to Productdetails
            >
                <Card.Cover
                    source={item.image}
                    style={{ width: '100%', height: 110, resizeMode: 'contain', alignSelf: 'center' }}
                />
                <Text style={{ color: colors.text, fontSize: 16, textAlign: 'center', marginVertical: 5 }}>
                    {item.description}
                </Text>
            </Card>
        );
    };

    const apperance1 = ({ item }) => {
        return (
            <Card
            style={{ width: screenWidth / 2 - 20, margin: 5, borderRadius: 10, backgroundColor: 'white' }}
            onPress={() => navigation.navigate('Categorylist', { category: item.description })} // Pass category to Categorylist
            >
                <Card.Cover
                    source={item.image}
                    style={{ width: '100%', height: 140, resizeMode: 'contain', alignSelf: 'center' }}
                />
                <Text style={{ color: colors.text, fontSize: 16, textAlign: 'center', marginVertical: 5 }}>
                    {item.description}
                </Text>
                {item.text && (
                    <Text style={{ color: colors.text, fontSize: 16, textAlign: 'center' }}>
                        {item.text}
                    </Text>
                )}
            </Card>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <ScrollView>
                <View style={{ flex: 1, backgroundColor: colors.primary, padding: 10 }}>
                    <Text style={{ fontSize: 22, color: colors, margin: 8, fontWeight: 'bold', alignSelf: 'center', textAlign: 'center' }}>ALL BRANDS</Text>

                    {/* <Text style={{ fontSize: 15, color: colors.e, margin: 8, fontWeight: 'bold', textAlign: 'left' }}>All Categories</Text>
                    <FlatList
                        data={DATA}
                        renderItem={apperance}
                        numColumns={2}
                        keyExtractor={(item, index) => index.toString()}
                        style={{ alignSelf: 'center', marginBottom: 20 }}
                    /> */}
 
                    <FlatList
                        data={DATA1}
                        renderItem={apperance1}
                        numColumns={2}
                        keyExtractor={(item, index) => index.toString()}
                        style={{ alignSelf: 'center', marginBottom: 20 }}
                    /> 
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}






