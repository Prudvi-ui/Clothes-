// import { StyleSheet, View, Text, Image, Dimensions, ScrollView, Alert, FlatList, ImageBackground } from 'react-native';
// import { useTheme, Card, Button, TextInput } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import React, { useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function Student({ navigation }) {
//     const [isLoading, setIsLoading] = useState(false);

//     const [userName, setUserName] = useState('');
//     const [Email, setEmail] = useState('');
//     const [phoneNumber, setPhoneNumber] = useState('')
 
    
//     const { colors } = useTheme();

  
//     return (
//         <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }}>
//             <ScrollView>

//                 <View style={{ flex: 1, backgroundColor: colors.primary }}>


//                     <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Name' value={userName} onChangeText={setUserName} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20, borderColor: colors.e, borderWidth: 0.1 }}></TextInput>

//                     <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Phone Number' value={Email} onChangeText={setEmail} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20, borderColor: colors.e, borderWidth: 0.1 }}></TextInput>
//                     <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Email' value={phoneNumber} onChangeText={setPhoneNumber} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20, borderColor: colors.e, borderWidth: 0.1 }}></TextInput>

//                     <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.e} labelStyle={{ fontSize: 20, fontWeight: 'bold', color: colors.primary }} style={{ width: '65%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 5, marginTop: 20, marginBottom: 30 }} >Save</Button >
//                 </View>

//             </ScrollView>

//         </SafeAreaView>

//     )
// }



import { StyleSheet, View, Text, Image, Dimensions, ScrollView, Alert, FlatList, ImageBackground } from 'react-native';
import { useTheme, Card, Button, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Student({ navigation }) {
    const [isLoading, setIsLoading] = useState(false);

    const [userName, setUserName] = useState('');
    const [Email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('')

    const handleGetStarted = async () => {
        const userID = await AsyncStorage.getItem("ID");
        console.log("userid=", userID);
        try {
            console.log("========>", userID)
            console.log("=====>", Email)
            console.log("=====>", phoneNumber)
            const response = await fetch('http://10.0.2.2:3000/user/update-user', {
                method: 'POST',
                body: JSON.stringify({
                    user_id: userID,
                    user_name: userName,
                    email: Email,
                    mobile_number: phoneNumber,
                }),
                headers: {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });
    
            if (!response.ok) {
                throw new Error('Failed to update profile. Status: ' + response.status);
            }
            const data = await response.json();
            console.log("user updated data successfully ===> ", data);
            if (data.success) {
                // Check if the values are not undefined before setting them in AsyncStorage
                if (data.response.user_name !== undefined) {
                    await AsyncStorage.setItem('USERNAME', data.response.user_name);
                } else {
                    console.warn('USERNAME is undefined. Skipping saving to AsyncStorage.');
                }
    
                if (data.response.mobile_number !== undefined) {
                    await AsyncStorage.setItem('PHONENUMBER', data.response.mobile_number);
                } else {
                    console.warn('PHONENUMBER is undefined. Skipping saving to AsyncStorage.');
                }
    
                if (data.response.email !== undefined) {
                    await AsyncStorage.setItem('EMAIL', data.response.email);
                } else {
                    console.warn('EMAIL is undefined. Skipping saving to AsyncStorage.');
                }
                if (data.response.user_id !== undefined) {
                    await AsyncStorage.setItem('userid', data.response.user_id);
                } else {
                    console.warn('userid is undefined. Skipping saving to AsyncStorage.');
                }
    
                navigation.push("Profile");
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };
    
    const { colors } = useTheme();

    // useEffect(()=>{
    //     ids();
    // },[])

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }}>
            <ScrollView>

                <View style={{ flex: 1, backgroundColor: colors.primary }}>


                    <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Name' value={userName} onChangeText={setUserName} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20, borderColor: colors.e, borderWidth: 0.1 }}></TextInput>

                    <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Phone Number' value={Email} onChangeText={setEmail} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20, borderColor: colors.e, borderWidth: 0.1 }}></TextInput>
                    <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Email' value={phoneNumber} onChangeText={setPhoneNumber} style={{ fontSize: 16, width: '87%', backgroundColor: colors.primary, borderRadius: 5, padding: 3, marginStart: 28, marginTop: 20, borderColor: colors.e, borderWidth: 0.1 }}></TextInput>

                    <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.e} labelStyle={{ fontSize: 20, fontWeight: 'bold', color: colors.primary }} style={{ width: '65%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 5, marginTop: 20, marginBottom: 30 }} onPress={handleGetStarted}>Save</Button >


                </View>


            </ScrollView>

        </SafeAreaView>

    )
}