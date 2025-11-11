// import { View, Text, Image, ScrollView, FlatList, Dimensions,TouchableOpacity } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { Drawer } from 'react-native-paper'
// import { useTheme, Button,Card } from 'react-native-paper'
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

// export default function Demoproductdetails({ navigation }) {
//     const { colors } = useTheme();

//     const [quantities, setQuantities] = useState({});

 
//      const DATA3 = [
//       { image: require("../Image/A1.png"), description: 'ALLEN SOLLY', price: '1500', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A2.png"), description: 'ALLEN SOLLY WOMENS', price: '2500', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A3.png"), description: 'ALLEN SOLLY', price: '1600', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A4.png"), description: 'ALLEN SOLLY WOMENS', price: '1630', offer: '10%' ,text:'SHARTS'},
//       { image: require("../Image/A5.png"), description: 'ALLEN SOLLY', price: '2300', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A6.png"), description: "ALLEN SOLLY", price: '2400', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A7.png"), description: 'ALLEN SOLLY', price: '2030', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A8.png"), description: 'ALLEN SOLLY WOMENS', price: '2000', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A9.png"), description: 'ALLEN SOLLY', price: '1800', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A10.png"), description: 'ALLEN SOLLY', price: '1030', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A11.png"), description: 'ALLEN SOLLY', price: '1000', offer: '5% off',text:'SHARTS' },
//       { image: require("../Image/A12.png"), description: 'ALLEN SOLLY', price: '2300', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A13.png"), description: 'ALLEN SOLLY', price: '1200', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A14.png"), description: 'ALLEN SOLLY', price: '2600', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A15.png"), description: 'ALLEN SOLLY', price: '1300', offer: '10% off',text:'SHARTS' },
//       { image: require("../Image/A16.png"), description: 'ALLEN SOLLY', price: '1830', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A17.png"), description: 'ALLEN SOLLY', price: '1330', offer: '10% off' ,text:'SHARTS'},
//       { image: require("../Image/A18.png"), description: 'ALLEN SOLLY', price: '2800', offer: '10% off' ,text:'SHARTS'}
//      ]

//   const renderItem = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     return (
//       <View style={{ width: Dimensions.get('window').width / 2.1, alignSelf: 'center', margin: 4,}}>
//         <Card style={{  width: '100%', height: 250, marginTop: 10,borderRadius: 10, backgroundColor: 'white',}} onPress={()=>navigation.navigate('Productdetails')}>
//           <Image source={item.image} style={{  width: '90%', height: 120, borderRadius: 0, marginTop: 3}} />
//           <Text style={{ color: 'black',  fontSize: 16,  marginTop: 8,  marginHorizontal: 10,}}>{item.description}</Text>
//           <Text style={{  color: 'gray', fontSize: 13, marginTop: 8, marginHorizontal: 10,}}>{item.offer}</Text>
//           <Text style={{ color: 'black',fontSize: 17,marginTop: 8,marginHorizontal: 10,fontWeight: 'bold'}}>₹{item.price}</Text> 
//         </Card>
//       </View>
//     );
//   };

 

//     return (
//         <ScrollView>
//             <View style={{ backgroundColor: colors.primary }}>

//                 <Image source={require("../Image/A1.png")} resizeMode='contain' style={{ height: 300, width: '95%', alignSelf: 'center', justifyContent: 'center', margin: 10 }}></Image>

//                 <Text style={{ fontSize: 18, color: colors.text, marginStart: 10,fontWeight:'800' }}>ALLEN SOLLY</Text>


//                 <View style={{ flexDirection: 'row' }}>
//                     <Text style={{ fontSize: 18, color: colors.text, marginStart: 10, marginTop: 10 }}>Quantity: </Text>
//                     <Text style={{ fontSize: 18, color: colors.text, marginStart: 10, marginTop: 10, fontWeight: 'bold' }}>1 Piece</Text>
//                 </View>


//                 <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 25, marginTop: 10, marginStart: 20, fontWeight: 'bold' }}>₹1300</Text>
//                 <Text style={{  color: colors.text, justifyContent: 'center', fontSize: 13, marginTop: 1, marginStart: 20, textDecorationLine: 'line-through' }}> MRP: ₹1500</Text>
//                 <Text style={{  color: colors.text, justifyContent: 'center', fontSize: 14, marginTop: 6, marginStart: 20, }}>FREE delivery, Saturday, 11 November</Text>
//                 <Text style={{ color: colors.e, justifyContent: 'center', fontSize: 17, marginTop: 6, marginStart: 20, }}>Description</Text>

//                 <Text style={{ fontSize: 15, color: colors.text, marginTop: 7, marginStart: 16, }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Text>

//                 <Text style={{  color: colors.text, justifyContent: 'center', fontSize: 20, marginTop: 30, marginStart: 20, fontWeight: 'bold' }}>Similar Products</Text>
//                 <FlatList
//         data={DATA3}
//         renderItem={renderItem}
//         horizontal={true}
//         contentContainerStyle={{ alignSelf: 'center',margin: 9,}}
//       />
      
                      
//       <Button contentStyle={{ flexDirection: 'row' }} buttonColor={"black"} labelStyle={{ fontSize: 19, fontWeight: 'bold', color:colors.primary }} style={{ width: '65%', height: 50, borderColor:colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius:5, margin:7 }}onPress={()=>navigation.navigate('cart')}>
//                       Add Cart

//       </Button >

//             </View>
//         </ScrollView>
//     )
// }


import { View, Text, Image, ScrollView, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useTheme, Button, Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Demoproductdetails({ navigation }) {
  const { colors } = useTheme();
  
  const [quantities, setQuantities] = useState({});
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [price, setPrice] = useState(1300);
  
  const DATA3 = [
    { image: require("../Image/A1.png"), description: 'ALLEN SOLLY', price: '1500', offer: '10% off', text: 'SHIRTS' },
    { image: require("../Image/A2.png"), description: 'ALLEN SOLLY WOMENS', price: '2500', offer: '10% off', text: 'SHIRTS' },
    { image: require("../Image/A3.png"), description: 'ALLEN SOLLY', price: '1600', offer: '10% off', text: 'SHIRTS' },
    // ...other items
  ];
  
  const handleSizeChange = (size) => {
    setSelectedSize(size);
    if (size === 'S') {
      setPrice(1200);
    } else if (size === 'M') {
      setPrice(1300);
    } else if (size === 'L') {
      setPrice(1400);
    }
  };

  const renderItem = ({ item, index }) => {
    const quantity = quantities[index] || 0;
    return (
      <View style={{ width: Dimensions.get('window').width / 2.1, alignSelf: 'center', margin: 4 }}>
        <Card style={{ width: '100%', height: 250, marginTop: 10, borderRadius: 10, backgroundColor: 'white' }} onPress={() => navigation.navigate('Productdetails')}>
          <Image source={item.image} style={{ width: '90%', height: 120, borderRadius: 0, marginTop: 3 }} />
          <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>{item.description}</Text>
          <Text style={{ color: 'gray', fontSize: 13, marginTop: 8, marginHorizontal: 10 }}>{item.offer}</Text>
          <Text style={{ color: 'black', fontSize: 17, marginTop: 8, marginHorizontal: 10, fontWeight: 'bold' }}>₹{item.price}</Text>
        </Card>
      </View>
    );
  };

  return (
    <ScrollView>
      <View style={{ backgroundColor: colors.primary }}>
        <Image source={require("../Image/A1.png")} resizeMode='contain' style={{ height: 300, width: '95%', alignSelf: 'center', justifyContent: 'center', margin: 10 }} />

        <Text style={{ fontSize: 18, color: colors.text, marginStart: 10, fontWeight: '800' }}>ALLEN SOLLY</Text>

        <View style={{ flexDirection: 'row' }}>
          <Text style={{ fontSize: 18, color: colors.text, marginStart: 10, marginTop: 10 }}>Quantity: </Text>
          <Text style={{ fontSize: 18, color: colors.text, marginStart: 10, marginTop: 10, fontWeight: 'bold' }}>1 Piece</Text>
        </View>

        <View style={{ flexDirection: 'row', marginTop: 10, marginStart: 20 }}>
          <Text style={{ fontSize: 18, color: colors.text }}>Size: </Text>
          {['S', 'M', 'L'].map((size) => (
            <TouchableOpacity key={size} onPress={() => handleSizeChange(size)} style={{ marginHorizontal: 10 }}>
              <Text style={{ fontSize: 18, color: selectedSize === size ? 'blue' : colors.text }}>{size}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 25, marginTop: 10, marginStart: 20, fontWeight: 'bold' }}>₹{price}</Text>
        <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 13, marginTop: 1, marginStart: 20, textDecorationLine: 'line-through' }}> MRP: ₹1500</Text>
        <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 14, marginTop: 6, marginStart: 20 }}>FREE delivery, Saturday, 11 November</Text>
        <Text style={{ color: colors.e, justifyContent: 'center', fontSize: 17, marginTop: 6, marginStart: 20 }}>Description</Text>

        <Text style={{ fontSize: 15, color: colors.text, marginTop: 7, marginStart: 16 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Text>

        <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 20, marginTop: 30, marginStart: 20, fontWeight: 'bold' }}>Similar Products</Text>
        <FlatList
          data={DATA3}
          renderItem={renderItem}
          horizontal={true}
          contentContainerStyle={{ alignSelf: 'center', margin: 9 }}
        />

        <Button contentStyle={{ flexDirection: 'row' }} buttonColor={"black"} labelStyle={{ fontSize: 19, fontWeight: 'bold', color: colors.primary }} style={{ width: '65%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 5, margin: 7 }} onPress={() => navigation.navigate('cart')}>
          Add Cart
        </Button>
      </View>
    </ScrollView>
  );
}
