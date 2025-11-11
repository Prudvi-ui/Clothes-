import { View, Text } from 'react-native'
import React from 'react'
import { useTheme } from 'react-native-paper'
import { Colors } from 'react-native/Libraries/NewAppScreen';

export default function Demoabout() {
    const { colors } = useTheme();

    return (
        <View style={{ flex: 1, backgroundColor: colors.primary }}>

            <Text style={{ color: colors.text, fontSize: 34, fontWeight: 'bold', alignSelf: 'center', justifyContent: 'center', marginTop: 20 }}>About us</Text>
            <Text style={{ color: colors.text, fontSize:15, marginStart: 10, marginTop: 20, alignSelf: 'center',textAlign:'justify',textAlignVertical:'center'}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.</Text>
        </View>


    )
}
