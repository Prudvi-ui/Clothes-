// import React, { useState } from 'react'
// import { View, Text, Image, StyleSheet, ScrollView } from 'react-native'
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
// import { useTheme ,Button} from 'react-native-paper'
// import StepIndicator from 'react-native-step-indicator';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function Fooddelivery() {
//     const { colors } = useTheme()
//     const labels = ["Delivered", "Order Recieved", "OrderConfirmed", "Order Processed", "Order Delivered"];
//     const customStyles = {
//         stepIndicatorSize: 30,
//         currentStepIndicatorSize: 40,
//         separatorStrokeWidth: 3,
//         currentStepStrokeWidth: 5,
//         stepStrokeCurrentColor: '#fe7013',
//         separatorFinishedColor: '#fe7013',
//         separatorUnFinishedColor: colors.r,
//         stepIndicatorFinishedColor: '#fe7013',
//         stepIndicatorUnFinishedColor:colors.r,
//         stepIndicatorCurrentColor: '#ffffff',
//         stepIndicatorLabelFontSize: 15,
//         currentStepIndicatorLabelFontSize: 15,
//         stepIndicatorLabelCurrentColor: '#000000',
//         stepIndicatorLabelFinishedColor: '#ffffff',
//         stepIndicatorLabelUnFinishedColor: 'rgba(255,255,255,0.5)',
//         labelColor: '#666666',
//         labelSize: 18,
//         currentStepLabelColor: '#fe7013'
//         }
//     const [currentposition, setcurrentposition] = useState(0);





//     return (
//         <SafeAreaView style={{ flex: 1,backgroundColor:colors.primary }}>
//             <ScrollView>
//                 <View style={{ backgroundColor: colors.primary }}>

//                     <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

//                         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

//                             <View style={{ width: "70%" ,marginTop:10,marginStart:1}}>
//                                 <View style={{ flexDirection: 'row'}}>
//                                     <Icon name='map-marker' color={colors.text} size={25} style={{ height: 30, borderRadius: 18, }} />
//                                     <Text style={{ color: colors.text, marginStart:10, fontSize: 16,fontWeight:'bold' }}>Delhi/India</Text>
//                                 </View>
                                
//                                 <Text style={{ color: colors.text, marginStart:15, fontSize: 19, marginTop: 1, fontWeight: 'bold' }}>Shakti Nagar</Text>
//                             </View>
                           
//                             <View style={{ width: "30%" ,marginTop:10}}>
//                                 <View style={{ flexDirection: 'row'}}>
//                                     <Icon name='clock-time-four' color={colors.text} size={25} style={{ height: 30, borderRadius: 18, }} />
//                                     <Text style={{ color: colors.text, marginStart: 5, fontSize: 16 }}>Arrive Time</Text>
//                                 </View>
                                
//                                 <Text style={{ color: colors.text, marginStart:16, fontSize: 19, marginTop: 1, fontWeight: 'bold' }}>15-20 min</Text>
//                             </View>

//                         </View>

//                     </View>



//                     <Text style={{ margin: 10, color: colors.text, fontSize: 20, fontWeight: 'bold' }}>Order Status</Text>
//                     <View style={{ width: "100%", height: 300, marginStart: 10 }}>
//                         <StepIndicator
//                             customStyles={customStyles}
//                             currentPosition={currentposition}
//                             labels={labels}
//                             direction='vertical'
//                         />
//                     </View>

//                     <Button style={{width:'66%',height:47,backgroundColor:colors.primary,alignSelf:'center',borderColor:colors.e,borderWidth:1,margin:10}} labelStyle={{color:colors.e,fontSize:19,padding:3}}>Continue Shopping</Button>

//                 </View>
//             </ScrollView>
//         </SafeAreaView>
//     )
// }





import React, { useState } from 'react'
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useTheme, Button } from 'react-native-paper'
import StepIndicator from 'react-native-step-indicator';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Fooddelivery({navigation}) {
    const { colors } = useTheme()
    
    const home=()=>{
        navigation.navigate("demobottomtab")
     }
    const labels = ["Delivered", "Order Recieved", "OrderConfirmed", "Order Processed", "Order Delivered"];
    const customStyles = {
        stepIndicatorSize: 30,
        currentStepIndicatorSize: 40,
        separatorStrokeWidth: 3,
        currentStepStrokeWidth: 5,
        
        stepStrokeCurrentColor: '#fe7013',
        separatorFinishedColor: '#fe7013',
        separatorUnFinishedColor: colors.r,
        stepIndicatorFinishedColor: '#fe7013',
        stepIndicatorUnFinishedColor: colors.r,
        stepIndicatorCurrentColor: '#ffffff',
        stepIndicatorLabelFontSize: 15,
        currentStepIndicatorLabelFontSize: 15,
        stepIndicatorLabelCurrentColor: '#000000',
        stepIndicatorLabelFinishedColor: '#ffffff',
        stepIndicatorLabelUnFinishedColor: 'rgba(255,255,255,0.5)',
        labelColor: '#666666',
        labelSize: 18,
        currentStepLabelColor: '#fe7013'
    }
    const [currentposition, setcurrentposition] = useState(1); // Initialize with value 1


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }}>
            <ScrollView>
                <View style={{ backgroundColor: colors.primary }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                            <View style={{ width: "70%", marginTop: 10, marginStart: 1 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Icon name='map-marker' color={colors.text} size={25} style={{ height: 30, borderRadius: 18, }} />
                                    <Text style={{ color: colors.text, marginStart: 10, fontSize: 16, fontWeight: 'bold' }}>Delhi/India</Text>
                                </View>

                                <Text style={{ color: colors.text, marginStart: 15, fontSize: 19, marginTop: 1, fontWeight: 'bold' }}>Shakti Nagar</Text>
                            </View>

                            <View style={{ width: "30%", marginTop: 10 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Icon name='clock-time-four' color={colors.text} size={25} style={{ height: 30, borderRadius: 18, }} />
                                    <Text style={{ color: colors.text, marginStart: 5, fontSize: 16 }}>Arrive Time</Text>
                                </View>

                                <Text style={{ color: colors.text, marginStart: 16, fontSize: 19, marginTop: 1, fontWeight: 'bold' }}>15-20 min</Text>
                            </View>

                        </View>

                    </View>



                    <Text style={{ margin: 10, color: colors.text, fontSize: 20, fontWeight: 'bold' }}>Order Status</Text>
                    <View style={{ width: "100%", height: 300, marginStart: 10 }}>
                        <StepIndicator
                            customStyles={customStyles}
                            currentPosition={currentposition}
                            labels={labels}
                            direction='vertical'
                            stepCount={5}
                        />
                    </View>
<TouchableOpacity>

                    <Button style={{ width: '66%', height: 47, backgroundColor: colors.primary, alignSelf: 'center', borderColor: colors.e, borderWidth: 1, margin: 10 }} labelStyle={{ color: colors.e, fontSize: 19, padding: 3 }}onPress={home}>Continue Shopping</Button>
                    </TouchableOpacity>

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}



