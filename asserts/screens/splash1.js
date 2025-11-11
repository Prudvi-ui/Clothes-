import { View, Text, SafeAreaView, Image } from 'react-native'
import React, { useEffect } from 'react'

export default function Splash({ navigation }) {

    useEffect(() => {
        // navigation.replace('Login');
        }, 3000);
    return (
        // <SafeAreaView style={{ width: "100%", flex: 1, justifyContent: 'center', alignSelf: 'center', backgroundColor: "black" }}>
            <View style={{ }}>
                <Image source={require("../images/Splash1.jpg")} style={{ resizeMode:'stretch',width:'100%',height:'100%'}}></Image>
            </View>
        // </SafeAreaView>
    )
}
