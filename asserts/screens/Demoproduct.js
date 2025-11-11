

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, Image } from 'react-native';
import { Button, Card,Checkbox } from 'react-native-paper';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Foodcart({ navigation }) {
    const { colors } = useTheme();
  const [checked, setChecked] = useState(false);

    const [cartItems, setCartItems] = useState([
        { id: 1, image: require("../Image/A1.png"), name: "ALLEN SOLLY", price: 1330, qty: 1,  },
        { id: 2, image: require("../Image/A2.png"), name: "ALLEN SOLLY", price: 2200, qty: 1 },
        { id: 3, image: require("../Image/A3.png"), name: "ALLEN SOLLY", price: 1300, qty: 1, }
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
                        <Text style={{ fontSize: 18, color: colors.text, fontWeight: 'bold' }}>{item.name}</Text>
                        <Text style={{ fontSize: 14, color: colors.text }}>{item.unit}</Text>
                        <Text style={{ fontSize: 16, color: colors.text }}>₹{item.price}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <TouchableOpacity onPress={() => updateQty(item.id, item.qty - 1)}>
                            <Icon name="minus" size={24} color={colors.text} style={{ marginRight: 10 }} />
                        </TouchableOpacity>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginHorizontal: 10 }}>{item.qty}</Text>
                        <TouchableOpacity onPress={() => updateQty(item.id, item.qty + 1)}>
                            <Icon name="plus" size={24} color={colors.text} style={{ marginRight: 10 }} />
                        </TouchableOpacity>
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
        <ScrollView style={{ backgroundColor: colors.background }}>
            <View style={{ flex: 1 }}>
                <FlatList
                    data={cartItems}
                    renderItem={renderItem}
                    keyExtractor={item => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                />

                 
<Text style={{ fontSize: 16, color: 'red', margin: 7, marginTop: 7, fontWeight: '700', alignSelf: 'flex-end', right: 8 }}onPress={()=>navigation.navigate('demobottomtab')}>+Add More Products</Text>
       <View style={{width:'90%',alignSelf:'center'}}>
       <Text style={{ fontSize: 19, color: colors.text, margin: 7, marginTop: 7, fontWeight: '700',  }}>Wallet</Text>

 <View style={{width:'90%',height:77,alignSelf:'center',borderColor:colors.e,borderWidth:0.7,backgroundColor:colors.primary,borderRadius:9}}>
 <View style={{flexDirection:'row'}}>
 <Text style={{ fontSize: 15, color: colors.text, margin: 7, marginTop: 7, fontWeight: '700',  }}>Pay Using Wallet </Text>
 <Checkbox
         status={checked ? 'checked' : 'unchecked'}
         onPress={() => setChecked(!checked)}
         color="#008080" 
       />
 </View>
 <Text style={{ fontSize: 15, color: colors.text, marginStart:7,   }}>Your Current Wallet Balance is : ₹12 </Text>

      

 </View>

       </View>

<View style={{width:'90%',alignSelf:'center'}}>
<Text style={{ fontSize: 19, color: colors.text, margin:8, fontWeight: '700',  }}>Bill Details</Text>

</View>

                <Card style={{ marginTop: 20, padding: 10, backgroundColor: colors.primary, marginHorizontal: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ fontSize: 16, color: colors.text }}>Sub Total</Text>
                        <Text style={{ fontSize: 16, color: colors.text }}>₹{subtotal}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ fontSize: 16, color: colors.text }}>Discount & Coupon</Text>
                        <Text style={{ fontSize: 16, color: colors.text }}>- ₹10</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ fontSize: 16, color: colors.text }}>Delivery Fee</Text>
                        <Text style={{ fontSize: 16, color: colors.text }}>Free</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ fontSize: 16, color: colors.text, fontWeight: '700' }}>Total</Text>
                        <Text style={{ fontSize: 16, color: colors.text }}>₹{subtotal - 10}</Text>
                    </View>
                </Card>
                <TouchableOpacity onPress={() => navigation.navigate("Demoaddress")} style={{  marginTop: 10 }}>
                         <Button style={{ width: '58%', height: 47, backgroundColor: colors.primary, alignSelf: 'center', borderColor: colors.e, borderWidth: 1, margin: 10 }} labelStyle={{ color: colors.e, fontSize: 17, padding: 3 }}onPress={()=>navigation.navigate('Demoaddress')}>+ Add Delivery Address</Button>

                </TouchableOpacity>
                <TouchableOpacity style={{ bottom:8,margin:6 }}>
                        <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.e} labelStyle={{ fontSize: 14, fontWeight: 'bold', color: colors.primary }} style={{ width: '58%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 5,  }}onPress={()=>navigation.navigate('Address')}>PROCEED TO CHECKOUT</Button>

                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

