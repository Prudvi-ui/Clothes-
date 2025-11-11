// import { View, Text, Image, TouchableOpacity, SafeAreaView } from 'react-native';
// import React, { useState } from 'react';
// import { TextInput, Button, Card } from 'react-native-paper';
// import { useTheme } from 'react-native-paper';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function Demologin({ navigation }) {
//   const { colors } = useTheme();
//   const [visible, setVisible] = useState(true);
//   const [Mail, setMail] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [Password, setPassword] = useState("");

//   const passVisible = () => {
//     setVisible(!visible);
//   }

//   const forgot = () => {
//     navigation.navigate("Demoforgot");
//   }

//   const handleGetStarted = async () => {
//     setIsLoading(true);
   
//     try {
//       console.log("done1");
//       const Data = await fetch('http://10.0.2.2:3000/user/login-user', {
//         method: 'POST',
//         body: JSON.stringify({
//           email: Mail,
//           password: Password
//         }),
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });

//       console.log("done2");

//       if (!Data.ok) {
//         throw new Error('Failed to login. Status: ' + Data.status);
//       }

//       const data = await Data.json();
//       console.log("Response data: ", data);

//       if (Data.success ) {
//         await AsyncStorage.setItem('USERNAME', data.Data.user_name);
//         await AsyncStorage.setItem('PHONENUMBER', data.Data.mobile_number);
//         await AsyncStorage.setItem('EMAIL', data.Data.email);
//         await AsyncStorage.setItem('OTP', data.Data.otp);
//         await AsyncStorage.setItem('REFERALCODE', data.Data.referal_code);
//         await AsyncStorage.setItem('ID', data.Data.user_id);
//         await AsyncStorage.setItem('PASSWORD', data.Data.password);

//         navigation.navigate("Verification");
//       } else {
//         alert("Please recheck your credentials.");
//       }
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={{ backgroundColor: colors.primary, flex: 1, justifyContent: 'center' }}>
//       <View style={{ justifyContent: 'center' }}>
//         <TextInput
//           textAlign='left'
//           left={<TextInput.Icon icon={'gmail'} />}
//           textColor={colors.text}
//           placeholderTextColor={colors.text}
//           textContentType='name'
//           mode='outlined'
//           activeOutlineColor={colors.text}
//           outlineColor={colors.text}
//           placeholder='Email'
//           onChangeText={setMail}
//           value={Mail}
//           style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20 }}
//         />
//         <TextInput
//           textAlign='left'
//           left={<TextInput.Icon icon={'lock'} />}
//           right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={passVisible} />}
//           textColor={colors.text}
//           placeholderTextColor={colors.text}
//           textContentType='name'
//           mode='outlined'
//           secureTextEntry={visible}
//           activeOutlineColor={colors.text}
//           outlineColor={colors.text}
//           placeholder='Password'
//           onChangeText={setPassword}
//           value={Password}
//           style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20 }}
//         />
//         <Text style={{ textAlign: 'right', fontSize: 15, color: colors.b, margin: 10 }} onPress={() => navigation.navigate('Verification')}> forgot password? </Text>
//         <Button
//           style={{ backgroundColor: colors.e, width: '39%', height: 48, alignSelf: 'center' }}
//           labelStyle={{ color: colors.primary, fontSize: 20, alignSelf: 'center', padding: 4 }}
//           onPress={handleGetStarted}
//         >
//           Sign In
//         </Button>
//         <Text style={{ alignSelf: 'center', fontSize: 15, color: colors.text, margin: 10 }} onPress={forgot}> OR </Text>
//         <View style={{ margin: 7, flexDirection: 'row', alignSelf: 'center', columnGap: 7, width: '94%', justifyContent: 'center' }}>
//           <Card style={{ width: '30%', height: 50, backgroundColor: colors.primary, borderColor: colors.a, borderWidth: 0.5 }}>
//             <TouchableOpacity>
//               <Image source={require("../Image/goog.png")} resizeMode='contain' style={{ width: '22%', height: 29, marginStart: 5, borderRadius: 10, alignSelf: 'center', margin: 10 }} />
//             </TouchableOpacity>
//           </Card>
//           <Card style={{ width: '30%', height: 50, borderColor: colors.b, borderWidth: 0.5 }}>
//             <TouchableOpacity>
//               <Image source={require("../Image/fb2.png")} resizeMode='contain' style={{ width: "23%", height: 30, marginStart: 5, borderRadius: 10, alignSelf: 'center', margin: 10 }} />
//             </TouchableOpacity>
//           </Card>
//         </View>
//         <View style={{ flexDirection: 'row', alignSelf: 'center', margin: 9 }}>
//           <Text style={{ fontSize: 18, color: colors.text }} onPress={forgot}> New Here? </Text>
//           <Text style={{ fontSize: 18, color: colors.a, fontWeight: '700' }} onPress={() => navigation.navigate('Demoregistration')}> Sign Up </Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// }


import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView,Alert } from 'react-native';
import { TextInput, Button, Card } from 'react-native-paper';
import { useTheme } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Demologin({ navigation }) {
  const { colors } = useTheme();
  const [visible, setVisible] = useState(true);
  const [user, setUser] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // const [password, setPassword] = useState('');
  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState('');

  const handleGetStarted = async () => {
    setIsLoading(true);
   
    try {
  //  console.log()
      const response = await fetch('http://10.0.2.2:3000/user/login-user', {
        method: 'POST',
        body: JSON.stringify({
          email:Email,
          password:Password
        }),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
      // navigation.navigate("OtpLogin")
 console.log("done2")
      if (!response.ok) {
        throw new Error('Failed to login. Status: ' + response.status);
      }
      const data = await response.json();
       if(data.success){
        await AsyncStorage.setItem('USERNAME', data.data.user_name);
        console.log(   'rrr', data.data.user_name)
        await AsyncStorage.setItem('PHONENUMBER', data.data.mobile_number);
        await AsyncStorage.setItem('EMAIL',data.data.email);
        await AsyncStorage.setItem('ID',data.data.user_id);
        await AsyncStorage.setItem('PASSWORD',data.data.password);
        console.log("data successfully ===> ", data)
        navigation.navigate("demobottomtab");
        // navigation.navigate("Loading");
      }else{
        // alert("please Recheck your Mobile Number")
      }
      
      // Navigate to Home screen
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    } 
  };
 
  const userdetails = (name) => {
    setUser(name);
    console.log(name);
  };

  const Emaildetails = (name) => {
    setEmail(name);
    console.log(name);
  nsole.log(name);
  };
};

  const passworddetails = (name) => {
    setPassword(name);
    co
  const passVisible = () => {
    setVisible(!visible);
  };

  const forgot = () => {
    navigation.navigate('Demoforgot');
  };

  const register = () => {
    navigation.navigate('Demoregistration');
  };

  
  return (
    <SafeAreaView style={{ backgroundColor: colors.primary, flex: 1, justifyContent: 'center' }}>
      {/* <Image source={require('../Image/Mart.png')} style={{ height: 250, width: 350, marginTop: -20, alignSelf: 'center' }} /> */}
      <View style={{ justifyContent: 'center' }}>
        <TextInput
          textAlign="left"
          left={<TextInput.Icon icon="account" />}
          textColor={colors.text}
          placeholderTextColor={colors.text}
          textContentType="name"
          mode="outlined"
          activeOutlineColor={colors.text}
          outlineColor={colors.text}
          placeholder="User name"
          onChangeText={Emaildetails}
          value={Email}
          style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28 }}
        />
        <TextInput
          textAlign="left"
          left={<TextInput.Icon icon="lock" />}
          right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={passVisible} />}
          textColor={colors.text}
          placeholderTextColor={colors.text}
          textContentType="name"
          mode="outlined"
          secureTextEntry={visible}
          activeOutlineColor={colors.text}
          outlineColor={colors.text}
          placeholder="Password"
          onChangeText={passworddetails}
          value={Password}
          style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20 }}
        />
        <Text style={{ textAlign: 'right', fontSize: 15, color: colors.b, margin: 10 }} onPress={() => navigation.navigate('Verification')}> forgot password? </Text>
        <Button style={{ backgroundColor: colors.e, width: '39%', height: 48, alignSelf: 'center' }} labelStyle={{ color: colors.primary, fontSize: 20, alignSelf: 'center', padding: 4 }} onPress={handleGetStarted}> Sign In</Button>
        <Text style={{ alignSelf: 'center', fontSize: 15, color: colors.text, margin: 10 }} onPress={forgot}> OR </Text>
        <View style={{ margin: 7, flexDirection: 'row', alignSelf: 'center', columnGap: 7, width: '94%', justifyContent: 'center' }}>
          <Card style={{ width: '30%', height: 50, backgroundColor: colors.primary, borderColor: colors.a, borderWidth: 0.5 }}>
            <TouchableOpacity >
              <Image source={require("../Image/goog.png")} resizeMode="contain" style={{ width: '22%', height: 29, marginStart: 5, borderRadius: 10, alignSelf: 'center', margin: 10 }} />
            </TouchableOpacity>
          </Card>
          <Card style={{ width: '30%', height: 50, borderColor: colors.b, borderWidth: 0.5 }}>
            <TouchableOpacity>
              <Image source={require("../Image/fb2.png")} resizeMode="contain" style={{ width: "23%", height: 30, marginStart: 5, borderRadius: 10, alignSelf: 'center', margin: 10 }} />
            </TouchableOpacity>
          </Card>
        </View>
        <View style={{ flexDirection: 'row', alignSelf: 'center', margin: 9 }}>
          <Text style={{ fontSize: 18, color: colors.text }} onPress={forgot}> New Here? </Text>
          <Text style={{ fontSize: 18, color: colors.a, fontWeight: '700' }} onPress={() => navigation.navigate('Demoregistration')}> Sign Up </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
