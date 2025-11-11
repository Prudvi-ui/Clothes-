// import { View, Text, Image, ImageBackground } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { useTheme } from 'react-native-paper';
// import { useNavigation } from '@react-navigation/native';


//   const Demosplash = ({navigation}) => {
//     useEffect(() => {
//         const delay = setTimeout(() => {
//           navigation.navigate('Demologin'); 
//         }, 2000);
    
//         return () => clearTimeout(delay); 
//       }, []);

//     const { colors } = useTheme();
//     return (
//         <View style={{ flex: 1, backgroundColor: colors.text, justifyContent: 'center', }}>
//             <ImageBackground source={require("../Image/grocery4.jpg")} resizeMode='cover' style={{ height: '100%', width: '100%', alignSelf: 'center', justifyContent: 'center',  }}>

//             <Image source={require("../Image/icon.png")}  style={{ width: "40%", height: 163,  borderRadius: 10,alignSelf:'center' }}></Image>
//             <Text style={{   fontSize:33, color: colors.a,fontWeight:'700' ,alignSelf:'center',}} > Desi Mart </Text>
//             <Text style={{   fontSize:18, color: '#6F4E37',fontWeight:'700' ,alignSelf:'center',}} > Best For Daily Needs</Text>

//             </ImageBackground>

//         </View>
//     )
// }

// export default Demosplash;







// import React, { useState, useEffect } from 'react';
// import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// const CategoryScreen = ({ navigation }) => {
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   useEffect(() => {
//     // Mock data for grocery categories
//     const groceryCategories = [
//       { id: 1, name: 'Fruits & Vegetables', icon: 'food-apple', items: [{ name: 'Apple', image: require("./Image/cate1.jpg") }, { name: 'Banana', image: require("./Image/cate1.jpg") }, { name: 'Orange', image: require("./Image/cate1.jpg") }] },
//       { id: 2, name: 'Dairy & Eggs', icon: 'egg', items: [{ name: 'Milk', image: require("./Image/cate1.jpg") }, { name: 'Eggs', image: require("./Image/cate1.jpg") }, { name: 'Cheese', image:require("./Image/cate1.jpg") }] },
//       { id: 3, name: 'Bakery', icon: 'bread-slice', items: [{ name: 'Bread', image: require("./Image/cate1.jpg") }, { name: 'Croissant', image: require("./Image/cate1.jpg") }, { name: 'Baguette', image: require("./Image/cate1.jpg") }] },
//       { id: 4, name: 'Meat & Seafood', icon: 'fish', items: [{ name: 'Chicken', image: require("./Image/cate1.jpg") }, { name: 'Beef', image: require("./Image/cate1.jpg") }, { name: 'Salmon', image: require("./Image/cate1.jpg") }] },
//       { id: 5, name: 'Pantry Staples', icon: 'food-variant', items: [{ name: 'Rice', image: require("./Image/cate1.jpg") }, { name: 'Pasta', image: require("./Image/cate1.jpg") }, { name: 'Flour', image:require("./Image/cate1.jpg") }] },
//       // Add more categories as needed
//     ];
//     setCategories(groceryCategories);
//   }, []);

//   const handleCategoryPress = (category) => {
//     setSelectedCategory(category);
//   };

//   const renderCategoryItem = ({ item }) => (
//     <TouchableOpacity
//       style={[styles.categoryItem, selectedCategory === item && styles.selectedCategory]}
//       onPress={() => handleCategoryPress(item)}
//     >
//       <Icon name={item.icon} size={24} color="#333" />
//       <Text style={styles.categoryName}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   const renderItem = ({ item }) => (
//     <TouchableOpacity style={styles.itemContainer} onPress={() => navigation.navigate('Products', { item })}>
//       <Image source={item.image} style={styles.itemImage} />
//       <Text style={styles.itemName}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.categoryList}>
//         <FlatList
//           data={categories}
//           renderItem={renderCategoryItem}
//           keyExtractor={(item) => item.id.toString()}
//         />
//       </View>
//       <View style={styles.itemList}>
//         {selectedCategory && (
//           <FlatList
//             data={selectedCategory.items}
//             renderItem={renderItem}
//             keyExtractor={(item, index) => index.toString()}
//           />
//         )}
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     flexDirection: 'row', // Display categories and items side by side
//     backgroundColor: '#fff',
//     paddingHorizontal: 20,
//     paddingTop: 20,
//   },
//   categoryList: {
//     flex: 1, // Take up half of the screen
//   },
//   itemList: {
//     flex: 1, // Take up half of the screen
//     marginLeft: 20, // Add spacing between categories and items
//   },
//   categoryItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'pink',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 10,
//   },
//   selectedCategory: {
//     backgroundColor: 'green',
//   },
//   categoryName: {
//     marginLeft: 15,
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'black', // Change category text color
//     fontFamily: 'Arial', // Change category font family
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 10,
//     backgroundColor: '#f9f9f9',
//     padding: 10,
//     borderRadius: 5,
//   },
//   itemImage: {
//     width: 50,
//     height: 50,
//     // borderRadius: 25,
//     marginRight: 10,
//   },
//   itemName: {
//     fontSize: 16,
//     color: 'green', // Change item text color
//     fontFamily: 'Arial', // Change item font family
//   },
// });

// export default CategoryScreen;
import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Animated,Text } from 'react-native';

const  Demosplash= ({ navigation }) => {
  const scaleValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const scaleAnimation = Animated.timing(scaleValue, {
      toValue: 1,
      duration: 1000, // Adjust duration as needed
      useNativeDriver: true,
    });

    const timer = setTimeout(() => {
    navigation.navigate('Demologin'); 
    }, 2000);

    Animated.parallel([scaleAnimation.start(), timer]);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            transform: [{ scale: scaleValue }],
          },
        ]}>
        <Image
          source={require('../Image/Fashion.jpg')}
          style={styles.logo}
        />
      </Animated.View>
      <Text style={{alignSelf:'center',fontSize:12,color:'#FF3C00',fontWeight:'bold',marginTop:-80}}>POWERED BY</Text>
      <Text style={{alignSelf:'center',fontSize:12,color:'blue',fontWeight:'bold'}}>MABERU CREATIONS PVT LTD</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  logoContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '80%',
    // resizeMode: 'cover',
  },
});

export default Demosplash;
