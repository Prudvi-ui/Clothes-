import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';
import { createDrawerNavigator } from '@react-navigation/drawer';
import{createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';



import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Demosplash from './asserts/screens/Demosplash.js';
import Demologin from './asserts/screens/Demologin';
import Demoregistration from './asserts/screens/Demoregistration';
import Verification from './asserts/screens/Verification';
import cart from './asserts/screens/cart';
import Demohome from './asserts/screens/Demohome';
import Demoabout from './asserts/screens/Demoabout';
import Demoaddress from './asserts/screens/Demoaddress';
import Demoaddress2 from './asserts/screens/Demoaddress2';
import Demoproduct from './asserts/screens/Demoproduct';
import Productdetails from './asserts/screens/Productdetails';
import Democategory from './asserts/screens/Democategory';
import Demonotification from './asserts/screens/Demonotification';
import Demoprofile from './asserts/screens/Demoprofile';
import Demoeditprofile from './asserts/screens/Demoeditprofile';
import Demoordersdetails from './asserts/screens/Demoordersdetails';
import Demoinvoice from './asserts/screens/Demoinvoice';
import Demosearch from './asserts/screens/Demosearch';
import Demodelivery from './asserts/screens/Demodelivery';
import Editprofile from './asserts/screens/Editprofile';
import Confirmpassword from './asserts/screens/Confirmpassword';
import { useTheme } from 'react-native-paper';
import Home from './asserts/screens/Home';
import Categorylist from './asserts/screens/Categorylist';
import Address from './asserts/screens/Address';
import Payment from './asserts/screens/Payment';
import Success from './asserts/screens/Success';
import Orders from './asserts/screens/Orders';
import Wallet from './asserts/screens/Wallet';
import Profile from './asserts/screens/Profile';
import Addressadd from './asserts/screens/Addressadd';
import Yourorders from './asserts/screens/Yourorders.js'
import Receive from './asserts/screens/Receive.js'
import Hook from './asserts/screens/Hook.js'

const stack = createNativeStackNavigator();
const demobotstack = createBottomTabNavigator();
const schooltopstack = createMaterialTopTabNavigator();

export default function App() {
  const{colors}=useTheme();
  return (
    <NavigationContainer>
      
      <stack.Navigator initialRouteName='Demosplash' screenOptions={{
      headerStyle: {
        backgroundColor: 'green',
      },
      headerTintColor: colors.primary,
      headerTitleStyle: {
        fontWeight: 'bold',
      },

    }}>       
     <stack.Screen name='demobottomtab' component={Bottomstack2} options={{ headerShown: false }}></stack.Screen>
       <stack.Screen name='Demosplash' component={Demosplash} options={{ headerShown: false }}></stack.Screen>
        <stack.Screen name='Demologin' component={Demologin} options={{ headerShown:false }}></stack.Screen>
        <stack.Screen name='Demoregistration' component={Demoregistration} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Verification' component={Verification} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Hook' component={Hook} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoabout' component={Demoabout} options={{ headerShown: true }}></stack.Screen>
        {/* <stack.Screen name='Democategory' component={Democategory} options={{ headerShown: false }}></stack.Screen> */}
        <stack.Screen name='Demoaddress' component={Demoaddress} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoaddress2' component={Demoaddress2} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demohome' component={Demohome} options={{ headerShown: false }}></stack.Screen>
        <stack.Screen name='Productdetails' component={Productdetails} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demonotification' component={Demonotification} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoprofile' component={Demoprofile} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoeditprofile' component={Demoeditprofile} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoordersdetails' component={Demoordersdetails} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoinvoice' component={Demoinvoice} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demosearch' component={Demosearch} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demodelivery' component={Demodelivery} options={{ headerShown:false }}></stack.Screen>
        <stack.Screen name='Editprofile' component={Editprofile} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Confirmpassword' component={Confirmpassword} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Home' component={Home} options={{ headerShown: false }}></stack.Screen>
        {/* <stack.Screen name='Categorylist' component={Categorylist} options={{ headerShown: true }}></stack.Screen> */}
        <stack.Screen name='Address' component={Address} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Payment' component={Payment} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Success' component={Success} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Orders' component={Orders} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Wallet' component={Wallet} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Profile' component={Profile} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Addressadd' component={Addressadd} options={{ headerShown: true }}></stack.Screen>
        <stack.Screen name='Demoproduct' component={Demoproduct} options={{ headerShown: true }}></stack.Screen>
        {/* <stack.Screen name='Topstack' component={Topstack} options={{ headerShown: true}}></stack.Screen> */}
        <stack.Screen name='Receive' component={Receive} options={{ headerShown: true}}></stack.Screen>

        <stack.Screen 
        name='cart' 
        component={cart} 
        options={({ navigation }) => ({
          title: 'cart', // Set the title of the header
          headerStyle: {
            backgroundColor: 'green', // Change the background color if needed
            
          },
          headerTintColor: colors.primary, // Change the text color of the header
          headerTitleStyle: {
            fontWeight: 'bold', // Adjust the title font weight
            fontSize: 20 , // Adjust the title font size
          },
          headerTitleAlign: 'center', // Align the title to the center
         
        })}
      />
         <stack.Screen 
        name='Categorylist' 
        component={Categorylist} 
        options={({ navigation }) => ({
          title: 'Categorylist', // Set the title of the header
          headerStyle: {
            backgroundColor: 'green', // Change the background color if needed
          },
          headerTintColor: colors.primary, // Change the text color of the header
          headerTitleStyle: {
            fontWeight: 'bold', // Adjust the title font weight
            fontSize: 20 , // Adjust the title font size
          },

          headerTitleAlign: 'center', // Align the title to the center
          headerRight: () => (
            <Icon
              name="cart" // Adjust the icon name as needed
              size={28} // Adjust the icon size as needed
              color={colors.primary} // Adjust the icon color as needed
              style={{ marginRight: 15 }} // Adjust the margin as needed
             onPress={()=>navigation.navigate('cart')}
            />
          ),
        })}
      />
      </stack.Navigator>
    </NavigationContainer>

  )
}




export const Bottomstack2 = () => {
    const{colors}=useTheme();

  return (

    <demobotstack.Navigator initialRouteName='Demosplash'>
{/* 
       <demobotstack.Screen name='Demodelivery' component={Demodelivery} options={{
        title: 'Home',
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <Icon name='home' color='black' size={24} style={{ alignSelf: 'center', justifyContent: 'center' }} />
        ), tabBarLabelStyle: { fontSize: 15, color: 'black' }
      }} />  */}





 <demobotstack.Screen name='Home' component={Home} options={{
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <Icon name='credit-card-outline'  size={30} color={'#000000'} style={{ alignSelf: 'center', justifyContent: 'center', }} />
        ), tabBarLabelStyle: { fontSize: 15, color:'#000000' }
      }} /> 

{/* <demobotstack.Screen name='yourorder' component={Yourorders} options={{title:'Cart',
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <Icon name='cart' color='black' size={30} style={{ alignSelf: 'center', justifyContent: 'center' }} />
        ), tabBarLabelStyle: { fontSize: 15, color: 'black' }
      }} />  */}
   
   <demobotstack.Screen name='Democategory' component={Democategory} options={{
        title: 'Category',
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <Icon name='view-list-outline' color='black' size={24} style={{ alignSelf: 'center', justifyContent: 'center' }} />
        ), tabBarLabelStyle: { fontSize: 15, color: 'black' }
      }} />

      <demobotstack.Screen name='Demoprofile' component={Demoprofile} options={{
        title: 'Profile',
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <Icon name='account' color='black' size={24} style={{ alignSelf: 'center', justifyContent: 'center' }} />
        ), tabBarLabelStyle: { fontSize: 15, color: 'black' }
      }} />
    </demobotstack.Navigator>
  )
} 


// export const Topstack = () => {
//   return (
//     <schooltopstack.Navigator  >
//       <schooltopstack.Screen name='Orders' component={Orders} options={{}}  />
//       <schooltopstack.Screen name='Receive' component={Receive} options={{}} />
//       <schooltopstack.Screen name='Delivery' component={Hook} options={{}} />

//     </schooltopstack.Navigator>

//   )
// } 
