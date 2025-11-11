
// import * as React from 'react';
// import { SafeAreaView, StyleSheet, View, Text ,Dimensions,FlatList,Image} from 'react-native';
// import { Card, SegmentedButtons, useTheme, } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// export default function Fee({navigation}) {
//   const [value, setValue] = React.useState('');
//   const [feeData, setfeeData] = React.useState([]);
 
//   const { colors } = useTheme();
//   const horizontal=[{id:'Order ID:13338',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Receive',Name:'Supplier: Pavan textiles', image: require("../Image/A2.png")},{id:'Order ID:10294',price:'Total Price: Rs.230',type:'Payment Mode: Online',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Delivery',Name:'Supplier: Sai textiles', image: require("../Image/A5.png")},{id:'Order ID:09536',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Receive',Name:'Supplier: Indu showroom', image: require("../Image/A6.png")},{id:'Order ID:74257',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Receive',Name:'Supplier: Dheeraj clothes ', image: require("../Image/A8.png")},{id:'Order ID:12356',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Delivery',Name:'Supplier: Riya textiles', image: require("../Image/A1.png")}]

//     const apperance=(data)=>{
//         console.log("data:",data)

//         return(
          
//     <View style={{flex:1,backgroundColor:colors.primary,margin:8,}}>
//     <Card style={{width:'96%',alignSelf:'center',}}>
//       <View style={{flexDirection:'row',justifyContent:'space-between'}}>

//     <View style={{alignSelf:'center' }}>

//     <Text style={{ color: colors.e, fontSize: 15,margin:2,fontWeight:'800',padding:3 }} > {data.item.id} </Text>

//     <Text style={{ color: colors.text, fontSize: 16,fontWeight:'400',padding:3 }} >{data.item.Name}</Text>

//     <Text style={{ color: colors.text, fontSize: 16,fontWeight:'400',padding:3 }} >{data.item.price}</Text>
//     <Text style={{ color: colors.text, fontSize: 16,fontWeight:'400' ,padding:3}} >{data.item.type}</Text>

//     <Text style={{ color: 'grey', fontSize: 14,fontWeight:'500',padding:5 }} >{data.item.time}</Text>
//     </View>


//     <View style={{flexDirection:'row'}}>
// <Image source={data.item.image} style={{ width: '44%', height: 79,margin:9}} />
// </View>
// </View>

    
    
    
    
    
//     </Card>
     
//             </View>

//         )


//     }




//   return (

//     <SafeAreaView style={{  flex: 1,height:600,
//      alignItems: 'center',}}>
//       <View style={{flex:1,width:'100%',backgroundColor:colors.primary,}}>

//       <View style={{width:'77%',margin:5,alignSelf:'center'}}>
// {/* 
//       <SegmentedButtons
//         value={value}
//         onValueChange={setValue}
//         buttons={[
//           {
//             value: 'All',
//             label: 'All ',
//             onPress:(allFee)
//           },
//           {
//             value: 'Receive',
//             label: 'Receive',
//             onPress:(paidFee)

//           },
//           {
//             value: 'Delivery',
//             label: 'Delivery',
//             onPress:(unpaidFee)

//           },
//         ]} 
//       /> */}

//     </View  >
// <FlatList data={horizontal} renderItem={apperance} horizontal={false} ></FlatList>

//     </View>


//     </SafeAreaView>
//   );
// };













import * as React from 'react';
import { SafeAreaView, StyleSheet, View, Text ,Dimensions,FlatList,Image} from 'react-native';
import { Card, SegmentedButtons, useTheme, } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Fee({navigation}) {
  const [value, setValue] = React.useState('');
  const [feeData, setfeeData] = React.useState([]);
 
  const { colors } = useTheme();
  const horizontal=[{id:'Order ID:13338',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Receive',Name:'Supplier: Pavan textiles', image: require("../Image/A2.png")},{id:'Order ID:10294',price:'Total Price: Rs.230',type:'Payment Mode: Online',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Delivery',Name:'Supplier: Sai textiles', image: require("../Image/A5.png")},{id:'Order ID:09536',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Receive',Name:'Supplier: Indu showroom', image: require("../Image/A6.png")},{id:'Order ID:74257',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Receive',Name:'Supplier: Dheeraj clothes ', image: require("../Image/A8.png")},{id:'Order ID:12356',price:'Total Price: Rs.230',type:'Payment Mode: Cash',time:'Time : 25 jan 2024,  09:00Am-10Am',status:'Delivery',Name:'Supplier: Riya textiles', image: require("../Image/A1.png")}]

  const apperance=(data)=>{
      console.log("data:",data)

      return(
        
  <View style={{flex:1,backgroundColor:colors.primary,margin:8,}}>
  <Card style={{width:'96%',alignSelf:'center',}}>
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>

  <View style={{alignSelf:'center' }}>

  <Text style={{ color: colors.e, fontSize: 15,margin:2,fontWeight:'800',padding:3 }} > {data.item.id} </Text>

  <Text style={{ color: colors.text, fontSize: 16,fontWeight:'400',padding:3 }} >{data.item.Name}</Text>

  <Text style={{ color: colors.text, fontSize: 16,fontWeight:'400',padding:3 }} >{data.item.price}</Text>
  <Text style={{ color: colors.text, fontSize: 16,fontWeight:'400' ,padding:3}} >{data.item.type}</Text>

  <Text style={{ color: 'grey', fontSize: 14,fontWeight:'500',padding:5 }} >{data.item.time}</Text>
  </View>


  <View style={{flexDirection:'row'}}>
<Image source={data.item.image} style={{ width: '44%', height: 79,margin:9}} />
</View>
</View>

  
  
  
  
  
  </Card>
   
          </View>

      )


  }


  const allFee=()=>{
setfeeData(horizontal)
  }
  // const paidFee=()=>{
  //  const paiddata= horizontal.filter(item=>item.status=='Delivery');
  //  setfeeData(paiddata)
   
  // }
  const unpaidFee=()=>{
    const unpaiddata= horizontal.filter(item=>item.status=='Receive');
    setfeeData(unpaiddata)
  }

  return (

    <SafeAreaView style={{  flex: 1,height:600,
     alignItems: 'center',}}>
      <View style={{flex:1,width:'100%',backgroundColor:colors.primary,}}>

      <View style={{width:'77%',margin:5,alignSelf:'center'}}>

      <SegmentedButtons
        value={value}
        onValueChange={setValue}
        buttons={[
          {
            value: 'All',
            label: 'All ',
            onPress:(allFee)
          },
          // {
          //   value: 'Delivery',
          //   label: 'Delivery',
          //   onPress:(paidFee)

          // },
          {
            value: 'Receive',
            label: 'Receive',
            onPress:(unpaidFee)

          },
        ]} 
      />

    </View  >
<FlatList data={feeData} renderItem={apperance} horizontal={false} ></FlatList>

    </View>


    </SafeAreaView>
  );
};
























