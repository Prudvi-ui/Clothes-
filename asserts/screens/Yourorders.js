
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, Image } from 'react-native';
import { Button, Card, Checkbox } from 'react-native-paper';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Foodcart({ navigation }) {
    const { colors } = useTheme();
    const [checked, setChecked] = useState(false);

    const [cartItems, setCartItems] = useState([
        { id: 1, image: require("../Image/A1.png"), name: "Shart", price: 1230, qty: 1, unit: '1 Piece', text: 'Processing',text1:"Today" },
        { id: 2, image: require("../Image/A4.png"), name: "Shart", price: 2200, qty: 1, unit: '1 Piece', text: 'Cancelled',text1:"1/07/24" },
        { id: 3, image: require("../Image/A8.png"), name: "Shart", price: 1300, qty: 1, unit: '1 Piece', text: 'Deliverred' ,text1:"1/07/23"}
    ]);

    useEffect(() => {
        calculateSubtotal();
    }, [cartItems]);

    const [subtotal, setSubtotal] = useState(0);

    const calculateSubtotal = () => {
        let total = 0;
        cartItems.forEach(item => {
            total += item.price * item.qty;
        });
        setSubtotal(total);
    };

    const renderItem = ({ item }) => {
        return (
                <Card style={{ width: '90%', alignSelf: 'center', backgroundColor: colors.background, marginVertical: 10, padding: 10 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Image source={item.image} style={{ width: 80, height: 80, marginRight: 10 }} />
                        <View style={{ flex: 1 }}>
                            <View style={{ flexDirection: 'row' }}>
                            <Text style={{ fontSize: 18, color: colors.text, fontWeight: 'bold' }}>{item.name}</Text>
                            <Text style={{ fontSize: 18, color:"gray", fontWeight: 'bold', marginLeft: 140  }}>{item.text1}</Text>
                            </View>
                            <Text style={{ fontSize: 14, color: colors.text }}>{item.unit}</Text>
                            <View style={{ flexDirection: 'row', }}>
                                <Text style={{ fontSize: 16, color: colors.text }}>₹{item.price}</Text>
                                <Text style={{ fontSize: 16, color: "green", marginLeft: 140 }}>{item.text}</Text>
                            </View>
                        </View>
                    </View>
                </Card>
        );
    }

    const updateQty = (itemId, newQty) => {
        const updatedItems = cartItems.map(item => {
            if (item.id === itemId) {
                if (newQty < 1) {
                    // Remove item from cart if quantity becomes 0
                    return null;
                } else {
                    return { ...item, qty: newQty };
                }
            }
            return item;
        }).filter(Boolean); // Filter out null values
        setCartItems(updatedItems);
    };


    return (
        // <ScrollView style={{ backgroundColor: colors.background }}>
        <View style={{ flex: 1 }}>
            <TouchableOpacity onPress={()=> navigation.navigate('Home')}>
                <Icon name='arrow-left' color={"black"} size={26} style={{marginLeft:10,marginTop:10,}}> </Icon>
            </TouchableOpacity>
    <Text style={{ fontSize: 18, color:"black", fontWeight: 'bold',marginLeft:20,marginBottom:10,marginTop:20 }}>My Orders</Text>

            <FlatList
                data={cartItems}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
            />

        </View>
    );
}
