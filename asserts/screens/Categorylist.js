

// import React, { useState } from 'react';
// import { View, Text, FlatList, TouchableOpacity, Dimensions, Image, StyleSheet } from 'react-native';
// import { useTheme, Card, Button ,TextInput} from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// export default function Categorylist({ navigation }) {
//   const { colors } = useTheme();
//   const [quantities, setQuantities] = useState({});

//   const handleAdd = (index) => {
//     setQuantities(prevQuantities => {
//       const updatedQuantities = { ...prevQuantities };
//       if (updatedQuantities[index] === 0 || !updatedQuantities[index]) {
//         updatedQuantities[index] = 1;
//       } else {
//         updatedQuantities[index] += 1;
//       }
//       return updatedQuantities;
//     });
//   };

//   const handleSubtract = (index) => {
//     setQuantities(prevQuantities => {
//       if (prevQuantities[index] > 0) {
//         const updatedQuantities = { ...prevQuantities };
//         updatedQuantities[index] = prevQuantities[index] - 1;
//         return updatedQuantities;
//       }
//       return prevQuantities;
//     });
//   };


//     const DATA3 = [{ image: require("../Image/A1.png"), description: 'ALLEN SOLLY' ,price:'1500',offer:'10% off',text:'SHART'}, { image: require("../Image/A2.png"), description: 'ALLEN SOLLY WOMENS',price:'2500',offer:'10% off' ,text:'SHART'}, { image: require("../Image/A3.png"), description: 'ALLEN SOLLY',price:'1600',offer:'10% off',text:'SHART' }, { image: require("../Image/A4.png"), description: 'ALLEN SOLLY WOMENS',price:'1630' ,offer:'10%',text:'SHART'},{ image: require("../Image/A5.png"), description: 'ALLEN SOLLY' ,price:'2300',offer:'10% off',text:'SHART'},{ image: require("../Image/A6.png"), description: "ALLEN SOLLY" ,price:'2400',offer:'10% off',text:'SHART'},{ image: require("../Image/A7.png"), description: 'ALLEN SOLLY' ,price:'2030',offer:'10% off',text:'SHART'},{ image: require("../Image/A8.png"), description: 'ALLEN SOLLY WOMENS' ,price:'2000',offer:'10% off',text:'SHART'},{ image: require("../Image/A9.png"), description: 'ALLEN SOLLY' ,price:'1800',offer:'10% off',text:'SHART'},{ image: require("../Image/A10.png"), description: 'ALLEN SOLLY' ,price:'1030',offer:'10% off',text:'SHART'},{ image: require("../Image/A11.png"), description: 'ALLEN SOLLY' ,price:'1000',offer:'5% off',text:'SHART'},{ image: require("../Image/A12.png"), description: 'ALLEN SOLLY' ,price:'2300',offer:'10% off',text:'SHART'},{ image: require("../Image/A13.png"), description: 'ALLEN SOLLY' ,price:'1200',offer:'10% off',text:'SHART'},{ image: require("../Image/A14.png"), description: 'ALLEN SOLLY' ,price:'2600',offer:'10% off',text:'SHART'},{ image: require("../Image/A15.png"), description: 'ALLEN SOLLY' ,price:'1300',offer:'10% off',text:'SHART'},{ image: require("../Image/A16.png"), description: 'ALLEN SOLLY' ,price:'1830',offer:'10% off',text:'SHART'},{ image: require("../Image/A17.png"), description: 'ALLEN SOLLY' ,price:'1330',offer:'10% off',text:'SHART'},{ image: require("../Image/A18.png"), description: 'ALLEN SOLLY' ,price:'2800',offer:'10% off',text:'SHART'}]

//   const renderItem = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     return (
//       <View style={{ width: Dimensions.get('window').width / 2.1, alignSelf: 'center', margin: 4,}}>
//         <Card style={{  width: '100%', height: 385, marginTop: 10,borderRadius: 10, backgroundColor: 'white',}} onPress={()=>navigation.navigate('Productdetails')}>
//           <Image source={item.image} style={{  width: '100%', height: 270, borderRadius: 0, marginTop: 3}} />
//           <Text style={{ color: 'black',  fontSize: 16,  marginTop: 8,  marginHorizontal: 10,}}>{item.description}</Text>
//           <View style={{flexDirection:'row'}}>
//           <Text style={{  color: 'gray', fontSize: 13, marginTop: 8, marginHorizontal: 10,}}>{item.offer}</Text>
//           <Text style={{  color: 'black', fontSize: 13, marginTop: 8, marginHorizontal: 10,marginLeft:70}}>{item.text}</Text>
//           </View>
//           <View style={{flexDirection: "row",  borderRadius: 50,  justifyContent: 'space-between',  margin: 9,}}>
//             <Text style={{ color: 'black',fontSize: 17,marginTop: 8,marginHorizontal: 10,fontWeight: 'bold'}}>₹{item.price}</Text>
//             {quantity === 0 ? (
//               <Button
//                 mode="contained"
//                 onPress={() => handleAdd(index)}
//                 style={{ height: 38, borderRadius: 4, marginStart: 7, justifyContent: 'center', alignSelf: 'center', backgroundColor:"black" }}
//                 labelStyle={{ color: colors.primary, fontSize: 14 }}
//               >
//                 Add
//               </Button>
//             ) : (
//               <View style={{    flexDirection: 'row',
//             }}>
//                 <TouchableOpacity onPress={() => handleSubtract(index)}>
//                   <Icon name='minus' color={colors.text} size={20} style={{  marginTop: 10, width: 38, height: 38, borderRadius: 4, marginHorizontal: 7, justifyContent: 'center', textAlign: 'center', textAlignVertical: 'center', borderColor: 'gray', borderWidth: 1}} />
//                 </TouchableOpacity>
//                 <Text style={{   fontSize: 20, marginHorizontal: 4, textAlign: 'center', textAlignVertical: 'center', color: 'black',}}>{quantity}</Text>
//                 <TouchableOpacity onPress={() => handleAdd(index)}>
//                   <Icon name='plus' color={colors.text} size={20} style={{  marginTop: 10, width: 38, height: 38, borderRadius: 4, marginHorizontal: 7, justifyContent: 'center',textAlign: 'center',textAlignVertical: 'center',borderColor: 'gray',borderWidth: 1}} />
//                 </TouchableOpacity>
//               </View>
//             )}
//           </View>
//         </Card>
//       </View>
//     );
//   };

//   return (
//     <View style={{  flex: 1, backgroundColor: colors.primary,  padding: 10,}}>
//          <View style={{ width: '92%', height: 50, justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.g, padding: 1,  borderRadius: 10 }}>
//     <TextInput left={<TextInput.Icon icon={"magnify"} size={24} ></TextInput.Icon>} textAlign='left' textColor={colors.text} placeholderTextColor={colors.g} textContentType='name' activeUnderlineColor='transparent' underlineColor='transparent' placeholder='Type product name to search' style={{ fontSize: 14, width: '100%', height: 40, backgroundColor: 'transparent', borderRadius: 5, padding: 5, justifyContent: 'center', alignSelf: 'center' }} ></TextInput>
// </View>

//       <FlatList
//         data={DATA3}
//         renderItem={renderItem}
//         numColumns={2}
//         contentContainerStyle={{ alignSelf: 'center',margin: 9,}}
//       />
      
//     </View>
//   );
// }




import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useTheme, Card, Button, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DATA3 = [
  { image: require("../Image/d2.jpg"), description: 'women frock', price: '500', offer: '10% off', text: 'kurta set' },
  { image: require("../Image/d1.jpg"), description: 'dress ', price: '2500', offer: '20% off', text: 'Dress' },
  { image: require("../Image/A3.png"), description: 'cotton shirt', price: '1600', offer: '30% off', text: ' Shirt' },
  { image: require("../Image/A4.png"), description: 'women shirt', price: '1630', offer: '10%', text: 'Shirt' },
  { image: require("../Image/d3.jpg"), description: 'Ethinic frock', price: '2300', offer: '10% off', text: 'Frock ' },
  { image: require("../Image/A6.png"), description: "Shirt", price: '2400', offer: '10% off', text: 'SHIRTS' },
  { image: require("../Image/A7.png"), description: 'Shirt ', price: '2030', offer: '20% off', text: 'SHIRTS' },
  { image: require("../Image/d4.jpg"), description: 'Kurta set', price: '2000', offer: '25% off', text: 'kurta set' },
  { image: require("../Image/A9.png"), description: 'Shirts', price: '1800', offer: '10% off', text: 'SHIRTS' },
  { image: require("../Image/A10.png"), description: 'Shirt ', price: '1030', offer: '20% off', text: 'SHIRTS' },
  { image: require("../Image/d5.jpg"), description: 'LEE', price: '1000', offer: '30% off', text: 'kurta set' },
  { image: require("../Image/A12.png"), description: 'shirt', price: '2300', offer: '10% off', text: 'SHIRTS' },
  { image: require("../Image/d6.jpg"), description: 'Sarees ', price: '1200', offer: '10% off', text: 'sarees' },
  { image: require("../Image/A14.png"), description: 'Baniyan', price: '2600', offer: '20% off', text: 'SHIRTS' },
  { image: require("../Image/d7.jpg"), description: 'mens kurta suit ', price: '1300', offer: '10% off', text: 'kurta set' },
  { image: require("../Image/A16.png"), description: 'Shirt', price: '1830', offer: '10% off', text: 'SHIRTS' },
  { image: require("../Image/A17.png"), description: 'Shirt', price: '1330', offer: '20% off', text: 'Shirt' },
  { image: require("../Image/A18.png"), description: 'Shirt', price: '2800', offer: '10% off', text: 'SHIRTS' }
];

export default function Categorylist({ navigation }) {
  const { colors } = useTheme();
  const [quantities, setQuantities] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(DATA3);

  useEffect(() => {
    const Brandid = async () => {
      const Brand = await AsyncStorage.getItem("BrandID");
      console.log("==========>", Brand);
    };
    Brandid();
  }, []);


  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredData(DATA3);
    } else {
      const filteredItems = DATA3.filter(item => item.description.toLowerCase().includes(query.toLowerCase()));
      setFilteredData(filteredItems);
    }
  };

  const renderItem = ({ item, index }) => {
    const quantity = quantities[index] || 0;
    return (
      <View style={{ width: Dimensions.get('window').width / 2.1, alignSelf: 'center', margin: 4 }}>
        <Card style={{ width: '100%' , marginTop: 10, borderRadius: 10, backgroundColor: 'white',height:370 }} onPress={() => navigation.navigate('Productdetails')}>
          <Card.Cover source={item.image} style={{ width: '100%',  borderRadius: 0, marginTop: 3 ,height:250}} />
          <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>{item.description}</Text>
          {/* <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>{item.text}</Text> */}

          <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>₹{item.price}</Text>

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ color: 'gray', fontSize: 13, marginTop: 8, marginHorizontal: 10 }}>{item.offer}</Text>
          </View>
        </Card>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.primary, padding: 10 }}>
      <View style={{ width: '92%', height: 50, justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.g, padding: 1, borderRadius: 10 }}>
        <TextInput
          left={<TextInput.Icon icon="magnify" size={24} />}
          textAlign='left'
          textColor={colors.text}
          placeholderTextColor={colors.g}
          textContentType='name'
          activeUnderlineColor='transparent'
          underlineColor='transparent'
          placeholder='Type product name to search'
          style={{ fontSize: 14, width: '90%', height: 40, backgroundColor: 'transparent', borderRadius: 5, padding: 5, justifyContent: 'center', alignSelf: 'center' }}
          value={searchQuery}
          onChangeText={handleSearchChange}
        />

      </View>

      {/* Dropdown for filtered results */}
      {searchQuery.length > 0 && (
        <FlatList
          data={filteredData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => {
              setSearchQuery(item.description);
              setFilteredData([item]); // Optionally, close the dropdown
            }}>
              <Text style={{ padding: 10, backgroundColor: 'white', borderColor: colors.primary, borderWidth: 1 }}>{item.description}</Text>
            </TouchableOpacity>
          )}
          style={{ marginVertical: 10, maxHeight: 200 }}
        />
      )}

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={{ alignSelf: 'center', margin: 9 }}
      />
    </View>
  );
}






// import React, { useEffect, useState } from 'react';
// import { View, Text, FlatList, TouchableOpacity, Dimensions, Image } from 'react-native';
// import { useTheme, Card, TextInput } from 'react-native-paper';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const DATA3 = [
//   { image: require("../Image/d2.jpg"), description: 'PARK AVENUE', price: '500', offer: '10% off', text: 'kurta set' },
//   { image: require("../Image/d1.jpg"), description: 'INDO ERA ', price: '2500', offer: '20% off', text: 'Dress' },
//   { image: require("../Image/A3.png"), description: 'ALLEN SOLLY ', price: '1600', offer: '30% off', text: ' Shirt' },
//   { image: require("../Image/A4.png"), description: 'NIKE', price: '1630', offer: '10%', text: 'Shirt' },
//   { image: require("../Image/d3.jpg"), description: 'NIKE', price: '2300', offer: '10% off', text: 'Frock ' },
//   { image: require("../Image/A6.png"), description: "MAX", price: '2400', offer: '10% off', text: 'SHIRTS' },
//   { image: require("../Image/A7.png"), description: 'ALLEN SOLLY ', price: '2030', offer: '20% off', text: 'SHIRTS' },
//   { image: require("../Image/d4.jpg"), description: 'MAX', price: '2000', offer: '25% off', text: 'kurta set' },
//   { image: require("../Image/A9.png"), description: 'MAX', price: '1800', offer: '10% off', text: 'SHIRTS' },
//   { image: require("../Image/A10.png"), description: 'ALLEN SOLLY ', price: '1030', offer: '20% off', text: 'SHIRTS' },
//   { image: require("../Image/d5.jpg"), description: 'LEE', price: '1000', offer: '30% off', text: 'kurta set' },
//   { image: require("../Image/A12.png"), description: 'AUROLIA', price: '2300', offer: '10% off', text: 'SHIRTS' },
//   { image: require("../Image/d6.jpg"), description: 'ALLEN SOLLY ', price: '1200', offer: '10% off', text: 'sarees' },
//   { image: require("../Image/A14.png"), description: 'LEE', price: '2600', offer: '20% off', text: 'SHIRTS' },
//   { image: require("../Image/d7.jpg"), description: 'ALLEN SOLLY ', price: '1300', offer: '10% off', text: 'kurta set' },
//   { image: require("../Image/A16.png"), description: 'LEE', price: '1830', offer: '10% off', text: 'SHIRTS' },
//   { image: require("../Image/A17.png"), description: 'NIKE', price: '1330', offer: '20% off', text: 'Shirt' },
//   { image: require("../Image/A18.png"), description: 'ALLEN SOLLY ', price: '2800', offer: '10% off', text: 'SHIRTS' }
// ];

// export default function Categorylist({ navigation }) {
//   const { colors } = useTheme();
//   const [quantities, setQuantities] = useState({});
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filteredData, setFilteredData] = useState(DATA3);

//   useEffect(() => {
//     const fetchData = async () => {
//       const Brand = await AsyncStorage.getItem("BrandID");
//       console.log("Brand ID:", Brand);
//       // You can perform further actions with Brand ID if needed
//     };
//     fetchData();
//   }, []);

//   const handleSearchChange = (query) => {
//     setSearchQuery(query);
//     if (query.trim() === '') {
//       setFilteredData(DATA3);
//     } else {
//       const filteredItems = DATA3.filter(item => 
//         item.description.toLowerCase().includes(query.toLowerCase()) ||
//         item.text.toLowerCase().includes(query.toLowerCase()) ||
//         item.price.includes(query) || // Search by price (assuming input is numeric)
//         item.offer.toLowerCase().includes(query.toLowerCase()) || // Search by offer
//         (query.toLowerCase() === 'kurtaset' && item.text.toLowerCase() === 'kurta set') || // Specific search for 'kurtaset'
//         (query.toLowerCase() === 'dresses' && item.text.toLowerCase() === 'dress') // Specific search for 'dresses'
//       );
//       setFilteredData(filteredItems);
//     }
//   };

//   const handleItemClick = (item) => {
//     setSearchQuery(item.description);
//     setFilteredData([item]); // Update filtered list with only the selected item
//   };

//   const renderItem = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     return (
//       <TouchableOpacity style={{ width: Dimensions.get('window').width / 2.1, alignSelf: 'center', margin: 4 }} onPress={() => navigation.navigate('Productdetails')}>
//         <Card style={{ width: '100%', marginTop: 10, borderRadius: 10, backgroundColor: 'white', height: 370 }}>
//           <Card.Cover source={item.image} style={{ width: '100%', borderRadius: 0, marginTop: 3, height: 250 }} />
//           <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>{item.description}</Text>
//           <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>{item.text}</Text>
//           <Text style={{ color: 'black', fontSize: 16, marginTop: 8, marginHorizontal: 10 }}>₹{item.price}</Text>
//           <View style={{ flexDirection: 'row' }}>
//             <Text style={{ color: 'gray', fontSize: 13, marginTop: 8, marginHorizontal: 10 }}>{item.offer}</Text>
//           </View>
//         </Card>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: colors.primary, padding: 10 }}>
//       <View style={{ width: '92%', height: 50, justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.g, padding: 1, borderRadius: 10 }}>
//         <TextInput
//           left={<TextInput.Icon icon="magnify" size={24} />}
//           textAlign='left'
//           textColor={colors.text}
//           placeholderTextColor={colors.g}
//           textContentType='name'
//           activeUnderlineColor='transparent'
//           underlineColor='transparent'
//           placeholder='Type any keywords to search'
//           style={{ fontSize: 14, width: '90%', height: 40, backgroundColor: 'transparent', borderRadius: 5, padding: 5, justifyContent: 'center', alignSelf: 'center' }}
//           value={searchQuery}
//           onChangeText={handleSearchChange}
//         />
//       </View>

//       {/* Dropdown for filtered results */}
//       {searchQuery.length > 0 && (
//         <FlatList
//           data={filteredData}
//           keyExtractor={(item, index) => index.toString()}
//           renderItem={({ item }) => (
//             <TouchableOpacity onPress={() => handleItemClick(item)}>
//               <Text style={{ padding: 10, backgroundColor: 'white', borderColor: colors.primary, borderWidth: 1 }}>{item.description}</Text>
//             </TouchableOpacity>
//           )}
//           style={{ marginVertical: 10, maxHeight: 200 }}
//         />
//       )}

//       <FlatList
//         data={filteredData}
//         renderItem={renderItem}
//         numColumns={2}
//         contentContainerStyle={{ alignSelf: 'center', margin: 9 }}
//       />
//     </View>
//   );
// }

