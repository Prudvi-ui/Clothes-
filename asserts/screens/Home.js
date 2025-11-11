
// import { View, Text, TextBase, FlatList, Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { useTheme, TextInput, Card, Button } from 'react-native-paper'
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
// import Swiper from 'react-native-swiper'


// export default function Demohome4({ navigation }) {

// const{colors}=useTheme();
// const [number, setnumber] = useState(0);

// const [quantities, setQuantities] = useState({});
// const [quantities1, setQuantities1] = useState({});
// const [quantities2, setQuantities2] = useState({});

// const add = () => {
//   setnumber(number + 1);
// }
// const subtraction = () => {
//   if (number > 0) {
//       setnumber(number - 1);
//   }
// }

// const handleAdd = (index) => {
//   setQuantities(prevQuantities => {
//     const updatedQuantities = { ...prevQuantities };
//     if (updatedQuantities[index] === 0 || !updatedQuantities[index]) {
//       updatedQuantities[index] = 1;
//     } else {
//       updatedQuantities[index] += 1;
//     }
//     return updatedQuantities;
//   });
// };

// const handleSubtract = (index) => {
//   setQuantities(prevQuantities => {
//     if (prevQuantities[index] > 0) {
//       const updatedQuantities = { ...prevQuantities };
//       updatedQuantities[index] = prevQuantities[index] - 1;
//       return updatedQuantities;
//     }
//     return prevQuantities;
//   });
// };



// const DATA1 = [{ image: require("../Image/1.png"), description: 'ALLEN SOLLY' }, { image: require("../Image/2.png"), description: 'CK '}, { image: require("../Image/3.png"), description: 'adidas'}, { image: require("../Image/5.png"), description: 'Lee' }, { image: require("../Image/6.png"), description: 'max'}, { image: require("../Image/7.png"), description: 'NIKE' }, { image: require("../Image/8.png"), description: 'aurelia' },{ image: require("../Image/9.png"), description: 'PARK AVENUE'},{ image: require("../Image/10.png"), description: 'PUMA' },{ image: require("../Image/11.png"), description: 'Reebok' },{ image: require("../Image/12.png"), description: 'fastrack' },{ image: require("../Image/13.png"), description: 'Fabindia' }]

// const apperance1=(data)=>{
// console.log("data:",data);
// return(

//     <Card style={{  height: 150, backgroundColor: colors.primary, margin:7,width:'29%',alignSelf:'center',borderColor:colors.e,borderWidth:0.4 }} onPress={()=>navigation.navigate('Categorylist')}>

//     <Card.Cover source={data.item.image} style={{ width: 105, height: 90, resizeMode:'contain',alignSelf:'center' }}></Card.Cover>
// <Text style={{color:colors.text,fontSize:16,alignSelf:'center',marginTop:20}}> {data.item.description} </Text>
// <Text style={{color:colors.text,fontSize:16,alignSelf:'center'}}> {data.item.text} </Text>

// </Card>

// )
// }

// const handleAdd1 = (index) => {
//   setQuantities1(prevQuantities => {
//     const updatedQuantities = { ...prevQuantities };
//     if (updatedQuantities[index] === 0 || !updatedQuantities[index]) {
//       updatedQuantities[index] = 1;
//     } else {
//       updatedQuantities[index] += 1;
//     }
//     return updatedQuantities;
//   });
// };         

// const handleSubtract1 = (index) => {
//   setQuantities1(prevQuantities => {
//     if (prevQuantities[index] > 0) {
//       const updatedQuantities = { ...prevQuantities };
//       updatedQuantities[index] = prevQuantities[index] - 1;
//       return updatedQuantities;
//     }
//     return prevQuantities;
//   });
// };



// return(

//     <SafeAreaView style={{backgroundColor:colors.e,}}>

//         <View style={{  flexDirection: 'row',margin:8 }}>
//     <Icon name='map-marker' color={colors.p} size={24} style={{ marginStart: 10, width: '10%', height: 40, borderRadius: 5,  }} />
//     <Text style={{  fontSize: 15, color: colors.primary }}>Delivering to </Text>
//     <Text style={{  fontSize: 15, color: colors.primary,  fontFamily:'FuzzyBubbles-Bold' }}>Visakhapatnam (Urban)- 530001    </Text>
// </View>
//              <View style={{ width: '95%', height: 48, justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.g, padding: 1,  borderRadius: 10,bottom:7 }}>
//     <TextInput left={<TextInput.Icon icon={"magnify"} size={24}></TextInput.Icon>} right={<TextInput.Icon icon={"arrow-right"} size={24} ></TextInput.Icon>} textAlign='left' textColor={colors.text} placeholderTextColor={colors.g} textContentType='name' activeUnderlineColor='transparent' underlineColor='transparent' placeholder='Type product name to search' style={{ fontSize: 14, width: '100%', height: 40, backgroundColor: 'transparent', borderRadius: 5, padding: 5, justifyContent: 'center', alignSelf: 'center' }} ></TextInput>
// </View>

// <ScrollView>

//         <View style={{flex:1,backgroundColor:colors.primary,}}>



// <View style={{height:44}}></View>
// <View style={{ height: 300, width: '97%', marginStart: 8 }}>


//     <Swiper style={{ height: 220 }} dotStyle={{ width: 14, marginTop: -44 }} activeDotColor={'#4A1259'} activeDotStyle={{ width: 13, marginTop: -44 }} dotColor={'#D9D9D9'} showsButtons={false} loop={true} autoplayTimeout={2.0} autoplay={false}>

//         <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
//             <Image source={require("../Image/1.png")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
//         </View>

//         <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
//             <Image source={require("../Image/2.png")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
//         </View>

//         <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
//             <Image source={require("../Image/3.png")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
//         </View>

//         <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
//             <Image source={require("../Image/4.png")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
//         </View>

//         <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
//             <Image source={require("../Image/6.png")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
//         </View>
//     </Swiper>

// </View>

// <Text style={{ fontSize: 20, color: colors.k, fontWeight: 'bold',  marginStart: 7 }}>Shop By Category</Text>
{/* <FlatList data={DATA1} renderItem={apperance1} numColumns={3} horizontal={false} style={{alignSelf:'center',margin:10}}></FlatList> */ }




// <View style={{height:166}}>

// </View>
// </View>

// </ScrollView>

// </SafeAreaView>

// )

// }


import { View, Text, FlatList, Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useTheme, TextInput, Card, Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Swiper from 'react-native-swiper'
import AsyncStorage from '@react-native-async-storage/async-storage'


export default function Demohome4({ navigation }) {
  const { colors } = useTheme();

 

  const DATA = [
    { image: require("../Image/Menscloths.png"), description: 'Men', bid: 'BrandID1' ,text:'clothes'},
    { image: require("../Image/Womencloths.png"), description: 'Women  ', bid: 'BrandID2',text:'clothes' },
    { image: require("../Image/Kidscloths.png"), description: 'Kids', bid: 'BrandID9',text:'clothes' },
    { image: require("../Image/MensFootwear.png"), description: 'Mens', bid: 'BrandID4',text:'Footwear' },
    { image: require("../Image/Womensfootwear.png"), description: 'Womens ', bid: 'BrandID5',text:'Footwear' },
    { image: require("../Image/Accessories.png"), description: 'Accessories', bid: 'BrandID6' ,},
    { image: require("../Image/MensEssentials.png"), description: 'Mens', bid: 'BrandID7',text:'Essentials' },
    { image: require("../Image/WomenEssentials.png"), description: 'Womens', bid: 'BrandID8', text:'Essentials'},
    
];

  const apperance1 = async(data) => {
    console.log("data:", data);
    return (

      <Card style={{ height: 150, backgroundColor: "pink", margin: 7, width: '29%', alignSelf: 'center', borderColor: colors.e, borderWidth: 0.4 }} onPress={async () => {
        await AsyncStorage.setItem("BrandID",data.item.bid);
        navigation.navigate('Democategory')
      }}>

        <Card.Cover source={data.item.image} style={{ width: 105, height: 90, resizeMode: 'contain', alignSelf: 'center' }}></Card.Cover>
        <Text style={{ color: colors.text, fontSize: 16, alignSelf: 'center', marginTop: 9 }}> {data.item.description} </Text>
        <Text style={{ color: colors.text, fontSize: 16, alignSelf: 'center' }}> {data.item.text} </Text>

      </Card>

    )
  }

 


  return (
    <SafeAreaView style={{ backgroundColor: colors.e }}>
    
      <ScrollView>
        <View style={{ flex: 1, backgroundColor: colors.primary }}>
          <View style={{ height: 44 }}></View>
          <View style={{ height: 300, width: '97%', marginStart: 8 }}>
            <Swiper style={{ height: 220 }} dotStyle={{ width: 14, marginTop: -44 }} activeDotColor={'#4A1259'} activeDotStyle={{ width: 13, marginTop: -44 }} dotColor={'#D9D9D9'} showsButtons={false} loop={true} autoplayTimeout={1.0} autoplay={true}>
              <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
                <Image source={require("../Image/brand8.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
              </View>
              <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
                <Image source={require("../Image/brand2.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
              </View>
              <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
                <Image source={require("../Image/brand7.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
              </View>
              <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
                <Image source={require("../Image/brand6.jpg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 ,}}></Image>
              </View>
              <View style={{ height: 220, width: "97%", borderRadius: 100 }} >
                <Image source={require("../Image/brands5.jpeg")} resizeMode='contain' style={{ width: "100%", height: '100%', marginStart: 5, borderRadius: 10 }}></Image>
              </View>
            </Swiper>
          </View>

          <Text style={{ fontSize: 20, color: colors.k, fontWeight: 'bold', marginStart: 7 ,marginLeft:20}}>Shop By Category</Text>
          {/* <FlatList data={filteredData} renderItem={apperance1} numColumns={3} horizontal={false} style={{ alignSelf: 'center', margin: 10 }}></FlatList> */}
          <FlatList data={DATA} renderItem={apperance1} numColumns={3} horizontal={false} style={{ alignSelf: 'center', margin: 10 }}></FlatList>
          <View style={{ height: 166 }}></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

  
