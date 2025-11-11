// import React, { useRef } from 'react';
// import { FlatList, Image, StyleSheet, Animated, SafeAreaView,View, Dimensions } from 'react-native';

// const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

// export default Way2news = () => {
//   const scrollY = useRef(new Animated.Value(0)).current;

//   const DATA = [
//     { id: '1', source: require('../images/11.jpg'),source1: require('../images/41.jpg') },
//     { id: '2', source: require('../images/12.jpg'),source1: require('../images/42.jpg')  },
//     { id: '3', source: require('../images/13.jpg') ,source1: require('../images/43.jpg') },
//     { id: '4', source: require('../images/14.jpg'),source1: require('../images/44.jpg')  },
//     { id: '5', source: require('../images/15.jpg') ,source1: require('../images/45.jpg') },
//     { id: '6', source: require('../images/16.jpg') ,source1: require('../images/46.jpg') },
//     { id: '7', source: require('../images/17.jpg'),source1: require('../images/47.jpg')  },
//     { id: '8', source: require('../images/18.jpg') ,source1: require('../images/48.jpg') },
//     { id: '9', source: require('../images/19.jpg'),source1: require('../images/49.jpg')  },
//     { id: '10', source: require('../images/20.jpg'),source1: require('../images/50.jpg')  },
//     { id: '11', source: require('../images/21.jpg'),source1: require('../images/51.jpg')  },
//     { id: '12', source: require('../images/22.jpg'),source1: require('../images/52.jpg')  },
//     { id: '13', source: require('../images/23.jpg') ,source1: require('../images/53.jpg') },
//     { id: '14', source: require('../images/24.jpg') ,source1: require('../images/54.jpg') },
//   ];

//   const renderItem_1 = ({ item, index }) => {
//     const translateY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [-screenHeight / 2, 0, screenHeight / 2],
//       extrapolate: 'extend',
//     });

//     const scaleY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [1, 1, 1],
//       extrapolate: 'clamp',
//     });

//     return (
//       <View style={styles.imageContainer}>
//         <Animated.View style={[styles.foldingImageContainer, { transform: [{ translateY }, { scaleY }] }]}>
//           <Image source={item.source} style={styles.image} />
//         </Animated.View>
//         <Animated.View style={[styles.foldingImageContainer, { transform: [{ translateY }, { scaleY }] }]}>
//           <Image source={item.source1} style={styles.image} />
//         </Animated.View>
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={{ flex: 1, flexDirection: 'column' }}>
//       <View style={[styles.container, { flex: 1 }]}>
//         <Animated.FlatList
//           data={DATA}
//           renderItem={renderItem_1}
//           keyExtractor={(item) => item.id}
//           pagingEnabled
//           snapToInterval={screenHeight}
//           decelerationRate="fast"
//           bounces={false}
//           showsVerticalScrollIndicator={false}
//           scrollEventThrottle={16}
//           onScroll={Animated.event(
//             [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//             { useNativeDriver: true }
//           )}
//         />
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000000',
//   },
//   imageContainer: {
//     height: screenHeight,
//     width: screenWidth,
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'relative',
//   },
//   foldingImageContainer: {
//     width: screenWidth,
//     height: screenHeight,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     // resizeMode: 'cover'
//   },
// })




// import React, { useRef } from 'react';
// import { View, StyleSheet, FlatList, Dimensions, Animated, Image, SafeAreaView, ImageBackground } from 'react-native';

// const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// export default function Way2news() {
//   const scrollY = useRef(new Animated.Value(0)).current;

//   const DATA = [
//     { id: '1', source: require('../images/11.jpg'),source1: require('../images/41.jpg') },
//     { id: '2', source: require('../images/12.jpg'),source1: require('../images/42.jpg')  },
//     { id: '3', source: require('../images/13.jpg') ,source1: require('../images/43.jpg') },
//     { id: '4', source: require('../images/14.jpg'),source1: require('../images/44.jpg')  },
//     { id: '5', source: require('../images/15.jpg') ,source1: require('../images/45.jpg') },
//     { id: '6', source: require('../images/16.jpg') ,source1: require('../images/46.jpg') },
//     { id: '7', source: require('../images/17.jpg'),source1: require('../images/47.jpg')  },
//     { id: '8', source: require('../images/18.jpg') ,source1: require('../images/48.jpg') },
//     { id: '9', source: require('../images/19.jpg'),source1: require('../images/49.jpg')  },
//     { id: '10', source: require('../images/20.jpg'),source1: require('../images/50.jpg')  },
//     { id: '11', source: require('../images/21.jpg'),source1: require('../images/51.jpg')  },
//     { id: '12', source: require('../images/22.jpg'),source1: require('../images/52.jpg')  },
//     { id: '13', source: require('../images/23.jpg') ,source1: require('../images/53.jpg') },
//     { id: '14', source: require('../images/24.jpg') ,source1: require('../images/54.jpg') },
//   ];

//   const renderItem_1 = ({ item, index }) => {

//     const translateY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [-screenHeight / 2, 0, screenHeight / 2],
//       extrapolate: 'clamp',
//     });

//     const scaleY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [0.5, 1, 0.5],
//       extrapolate: 'clamp',
//     });



//     return (
//       <View style={styles.imageContainer}>
//           <Animated.View style={[styles.foldingImageContainer, { transform: [{ translateY }, { scaleY }] }]}>
//             {/* <ImageBackground source={item.source} style={styles.image}/>  */}
//           <Image source={item.source} style={styles.image} />
//         </Animated.View>
//         <Animated.View style={[styles.foldingImageContainer, { transform: [{translateY}, { scaleY}] }]}>
//           <Image source={item.source1} style={styles.image} />
//         </Animated.View>
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={{ flex: 1, flexDirection: 'column' }}>
//       <View style={[styles.container, { flex: 1 }]}>
//         <Animated.FlatList
//           data={DATA}
//           renderItem={renderItem_1}
//           keyExtractor={(item) => item.id}
//           pagingEnabled
//           snapToInterval={screenHeight}
//           decelerationRate="fast"
//           bounces={false}
//           showsVerticalScrollIndicator={false}
//           scrollEventThrottle={16}
//           onScroll={Animated.event(
//             [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//             { useNativeDriver: true }
//           )}
//         />
//       </View>

//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000000',
//   },
//   imageContainer: {
//     height: screenHeight,
//     width: screenWidth,
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'relative',
//   },

//   foldingImageContainer: {
//     width: screenWidth,
//     height: screenHeight,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     resizeMode: "cover",
//   }
// })

// import React, { useRef } from 'react';
// import { FlatList, Image, StyleSheet, Animated, View, Dimensions } from 'react-native';

// const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

// const Way2news = () => {
//   const scrollY = useRef(new Animated.Value(0)).current;

  // const DATA = [
  //   { id: '1', source: require('../images/11.jpg'), source1: require('../images/41.jpg') },
  //   { id: '2', source: require('../images/12.jpg'), source1: require('../images/42.jpg') },
  //   { id: '3', source: require('../images/13.jpg'), source1: require('../images/43.jpg') },
  //   { id: '4', source: require('../images/14.jpg'), source1: require('../images/44.jpg') },
  //   { id: '5', source: require('../images/15.jpg'), source1: require('../images/45.jpg') },
  //   { id: '6', source: require('../images/16.jpg'), source1: require('../images/46.jpg') },
  //   { id: '7', source: require('../images/17.jpg'), source1: require('../images/47.jpg') },
  //   { id: '8', source: require('../images/18.jpg'), source1: require('../images/48.jpg') },
  //   { id: '9', source: require('../images/19.jpg'), source1: require('../images/49.jpg') },
  //   { id: '10', source: require('../images/20.jpg'), source1: require('../images/50.jpg') },
  //   { id: '11', source: require('../images/21.jpg'), source1: require('../images/51.jpg') },
  //   { id: '12', source: require('../images/22.jpg'), source1: require('../images/52.jpg') },
  //   { id: '13', source: require('../images/23.jpg'), source1: require('../images/53.jpg') },
  //   { id: '14', source: require('../images/24.jpg'), source1: require('../images/54.jpg') },
  // ];

//   const renderItem = ({ item, index }) => {
//     const translateY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [-screenHeight / 2, 0, screenHeight / 2],
//       extrapolate: 'clamp',
//     });

//     const scaleY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [0.5, 1, 0.5],
//       extrapolate: 'clamp',
//     });

//     return (
//       <View style={styles.imageContainer}>
//         <Animated.View
//           style={[
//             styles.imageContainer,
//             {
//               transform: [
//                 { translateY },
//                 { scaleY },
//               ],
//             },
//           ]}
//         >
//           <Image source={item.source} style={styles.image} />
//         </Animated.View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <AnimatedFlatList
//         data={DATA}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         showsVerticalScrollIndicator={false}
//         snapToInterval={screenHeight}
//         decelerationRate="fast"
//         bounces={false}
//         contentContainerStyle={styles.contentContainer}
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//           { useNativeDriver: true }
//         )}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'black',
//   },
//   contentContainer: {
//     flexGrow: 1,
//   },
//   imageContainer: {
//     width: screenWidth,
//     height: screenHeight,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
// });

// export default Way2news;



// import React, { useRef } from 'react';
// import { FlatList, Image, StyleSheet, Animated, View, Dimensions } from 'react-native';

// const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
// const foldValues = useRef(data.map(() => new Animated.Value(0))).current;
// const Way2news = () => {
//   const foldImage = (index) => {
//     Animated.timing(foldValues[index], {
//       toValue: 1,
//       duration: 1000,
//       useNativeDriver: true,
//     }).start();
//   };
//   const scrollY = useRef(new Animated.Value(0)).current;

//   const data = [
//     { id: '1', source: require('../images/71.jpg') },
//     { id: '2', source: require('../images/22.jpg')},
//     { id: '3', source: require('../images/73.jpg')},
//     { id: '4', source: require('../images/74.jpg')},
//     { id: '5', source: require('../images/75.jpg')},
//     { id: '6', source: require('../images/76.jpg')},
//     { id: '7', source: require('../images/77.jpg') },
//     { id: '8', source: require('../images/78.jpg')},
//     { id: '9', source: require('../images/79.jpg')},
//     { id: '10', source: require('../images/80.jpg')},
//     { id: '11', source: require('../images/81.jpg')},
//     { id: '12', source: require('../images/82.jpg')},
//     { id: '13', source: require('../images/83.jpg')},
//     { id: '14', source: require('../images/84.jpg')},
//     { id: '15', source: require('../images/85.jpg')},
//     { id: '16', source: require('../images/86.jpg')},
//     { id: '17', source: require('../images/87.jpg')},
//     { id: '18', source: require('../images/88.jpg')},
//     { id: '19', source: require('../images/89.jpg')},
//     { id: '20', source: require('../images/90.jpg')},
//     { id: '21', source: require('../images/91.jpg')},
//     { id: '22', source: require('../images/92.jpg')},
//     { id: '23', source: require('../images/93.jpg')},
//     { id: '24', source: require('../images/94.jpg')},
//     { id: '25', source: require('../images/95.jpg')},
//     { id: '26', source: require('../images/96.jpg')},
//     // { id: '27', source: require('../images/97.jpg')},
//     // { id: '28', source: require('../images/98.jpg')},
  
//   ];
//   // const data = [
//   //   { id: '1', source: require('../images/11.jpg'), source1: require('../images/41.jpg') },
//   //   { id: '2', source: require('../images/12.jpg'), source1: require('../images/42.jpg') },
//   //   { id: '3', source: require('../images/13.jpg'), source1: require('../images/43.jpg') },
//   //   { id: '4', source: require('../images/14.jpg'), source1: require('../images/44.jpg') },
//   //   { id: '5', source: require('../images/15.jpg'), source1: require('../images/45.jpg') },
//   //   { id: '6', source: require('../images/16.jpg'), source1: require('../images/46.jpg') },
//   //   { id: '7', source: require('../images/17.jpg'), source1: require('../images/47.jpg') },
//   //   { id: '8', source: require('../images/18.jpg'), source1: require('../images/48.jpg') },
//   //   { id: '9', source: require('../images/19.jpg'), source1: require('../images/49.jpg') },
//   //   { id: '10', source: require('../images/20.jpg'), source1: require('../images/50.jpg') },
//   //   { id: '11', source: require('../images/21.jpg'), source1: require('../images/51.jpg') },
//   //   { id: '12', source: require('../images/22.jpg'), source1: require('../images/52.jpg') },
//   //   { id: '13', source: require('../images/23.jpg'), source1: require('../images/53.jpg') },
//   //   { id: '14', source: require('../images/24.jpg'), source1: require('../images/54.jpg') },
//   // ];

//   const renderItem = ({ item, index }) => {
//     const topFold = foldValues[index].interpolate({
//       inputRange: [0, 1],
//       outputRange: ['0deg', '-90deg'],
//     });
//     const bottomFold = foldValues[index].interpolate({
//       inputRange: [0, 1],
//       outputRange: ['0deg', '90deg'],
//     });
//     const translateY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [-screenHeight/2, 1, screenHeight/2],
//       extrapolate: 'clamp',
//     });

//     const scaleY = scrollY.interpolate({
//       inputRange: [(index - 1) * screenHeight, index * screenHeight, (index + 1) * screenHeight],
//       outputRange: [0.5, 1, 0.5],
//       extrapolate: 'clamp',
//     });


//     return (
//       <View style={styles.imageContainer}>
//         <Animated.View
//           style={[
//             styles.imageContainer,
//             {
//               transform: [
//                 { translateY },
//                 { scaleY },
//                 {rotateX: topFold},
//                 { rotateX: bottomFold }
//               ],
//             },
//           ]}
//         >
//           <Image source={item.source} style={styles.image} />
//         </Animated.View>

//         <Animated.View
//           style={[
//             styles.imageContainer,
//             {
//               transform: [
//                 { translateY },
//                 { scaleY },
//                 {rotateX: topFold},
//                 { rotateX: bottomFold }
//               ],
//             },
//           ]}
//         >
//           <Image source={item.source1} style={styles.image} />
//         </Animated.View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <AnimatedFlatList
//         data={data}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         showsVerticalScrollIndicator={false}
//         snapToInterval={screenHeight}
//         decelerationRate="fast"
//         bounces={false}
//         contentContainerStyle={styles.contentContainer}
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//           { useNativeDriver: true }
//         )}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'black',
//   },
//   contentContainer: {
//     flexGrow: 1,
//   },
//   imageContainer: {
//     width: screenWidth,
//     height: screenHeight,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
// });

// export default Way2news;



// import React, { useRef, useEffect } from 'react';
// import { View, Image, StyleSheet, Animated, Dimensions, TouchableWithoutFeedback, FlatList } from 'react-native';

// const { width:screenWidth, height:screenHeight } = Dimensions.get('window');

// const data = [
//   { id: '1', source: require('../images/11.jpg'), source1: require('../images/41.jpg') },
//   { id: '2', source: require('../images/12.jpg'), source1: require('../images/42.jpg') },
//   { id: '3', source: require('../images/13.jpg'), source1: require('../images/43.jpg') },
//   { id: '4', source: require('../images/14.jpg'), source1: require('../images/44.jpg') },
//   { id: '5', source: require('../images/15.jpg'), source1: require('../images/45.jpg') },
//   { id: '6', source: require('../images/16.jpg'), source1: require('../images/46.jpg') },
//   { id: '7', source: require('../images/17.jpg'), source1: require('../images/47.jpg') },
//   { id: '8', source: require('../images/18.jpg'), source1: require('../images/48.jpg') },
//   { id: '9', source: require('../images/19.jpg'), source1: require('../images/49.jpg') },
//   { id: '10', source: require('../images/20.jpg'), source1: require('../images/50.jpg') },
//   { id: '11', source: require('../images/21.jpg'), source1: require('../images/51.jpg') },
//   { id: '12', source: require('../images/22.jpg'), source1: require('../images/52.jpg') },
//   { id: '13', source: require('../images/23.jpg'), source1: require('../images/53.jpg') },
//   { id: '14', source: require('../images/24.jpg'), source1: require('../images/54.jpg') },
// ];

// const ImageFold = () => {
//   const foldValues = useRef(data.map(() => new Animated.Value(0))).current;

//   const foldImage = (index) => {
//     const currentValue = foldValues[index]._value === 0 ? 1 : 0;
//     Animated.timing(foldValues[index], {
//       toValue: currentValue,
//       duration: 2000,
//       useNativeDriver: true,
//     }).start();
//   };

//   useEffect(() => {
//     // Reset folding animation when new items are rendered
//     foldValues.forEach((value) => {
//       value.setValue(0);
//     });
//   }, [data]);

//   const renderItem = ({ item, index }) => {
//     const topFold = foldValues[index].interpolate({
//       inputRange: [0, 1],
//       outputRange: ['0deg', '-180deg'],
//     });

//     const bottomFold = foldValues[index].interpolate({
//       inputRange: [0, 1],
//       outputRange: ['0deg', '180deg'],
//     });

//     return (
//       <TouchableWithoutFeedback onPress={() => foldImage(index)}>
//         <View style={styles.imageContainer}>
//           <Animated.View style={[styles.imageHalf, styles.topHalf, { transform: [{  rotateX: bottomFold}] }]}>
//             <Image source={item.source} style={styles.image} />
//           </Animated.View>
//           <Animated.View style={[styles.imageHalf1, styles.bottomHalf, { transform: [{ rotateX: bottomFold }] }]}>
//             <Image source={item.source1} style={styles.image} />
//           </Animated.View>
//         </View>
//       </TouchableWithoutFeedback>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={data}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         pagingEnabled
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex:1
//   },
//   imageContainer: {
//     width: screenWidth,
//     height: screenHeight,
//     overflow: 'hidden',
//   },
//   imageHalf: {
//     width: '100%',
//     height: '50%',
//     backfaceVisibility: 'hidden',
//   },
//   imageHalf1: {
//     width: '100%',
//     height: '50%',
//     backfaceVisibility: 'hidden',
//   },
//   topHalf: {
//     position: 'absolute',
//     top: 0,
//     zIndex: 1,
//   },
//   bottomHalf: {
//     position: 'absolute',
//     bottom: 0,
//     zIndex: 0,
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
// });

// export default ImageFold;


// import React, { useRef, useEffect } from 'react';
// import { View, Image, StyleSheet, Animated, Dimensions, TouchableWithoutFeedback, FlatList } from 'react-native';

// const { width:screenWidth, height:screenHeight } = Dimensions.get('window');

// const data = [
//     { id: '1', source: require('../images/71.jpg') },
//     { id: '2', source: require('../images/22.jpg')},
//     { id: '3', source: require('../images/73.jpg')},
//     { id: '4', source: require('../images/74.jpg')},
//     { id: '5', source: require('../images/75.jpg')},
//     { id: '6', source: require('../images/76.jpg')},
//     { id: '7', source: require('../images/77.jpg') },
//     { id: '8', source: require('../images/78.jpg')},
//     { id: '9', source: require('../images/79.jpg')},
//     { id: '10', source: require('../images/80.jpg')},
//     { id: '11', source: require('../images/81.jpg')},
//     { id: '12', source: require('../images/82.jpg')},
//     { id: '13', source: require('../images/83.jpg')},
//     { id: '14', source: require('../images/84.jpg')},
//     { id: '15', source: require('../images/85.jpg')},
//     { id: '16', source: require('../images/86.jpg')},
//     { id: '17', source: require('../images/87.jpg')},
//     { id: '18', source: require('../images/88.jpg')},
//     { id: '19', source: require('../images/89.jpg')},
//     { id: '20', source: require('../images/90.jpg')},
//     { id: '21', source: require('../images/91.jpg')},
//     { id: '22', source: require('../images/92.jpg')},
//     { id: '23', source: require('../images/93.jpg')},
//     { id: '24', source: require('../images/94.jpg')},
//     { id: '25', source: require('../images/95.jpg')},
//     { id: '26', source: require('../images/96.jpg')},
//   // { id: '1', source: require('../images/11.jpg'), source1: require('../images/41.jpg') },
//   // { id: '2', source: require('../images/12.jpg'), source1: require('../images/42.jpg') },
//   // { id: '3', source: require('../images/13.jpg'), source1: require('../images/43.jpg') },
//   // { id: '4', source: require('../images/14.jpg'), source1: require('../images/44.jpg') },
//   // { id: '5', source: require('../images/15.jpg'), source1: require('../images/45.jpg') },
//   // { id: '6', source: require('../images/16.jpg'), source1: require('../images/46.jpg') },
//   // { id: '7', source: require('../images/17.jpg'), source1: require('../images/47.jpg') },
//   // { id: '8', source: require('../images/18.jpg'), source1: require('../images/48.jpg') },
//   // { id: '9', source: require('../images/19.jpg'), source1: require('../images/49.jpg') },
//   // { id: '10', source: require('../images/20.jpg'), source1: require('../images/50.jpg') },
//   // { id: '11', source: require('../images/21.jpg'), source1: require('../images/51.jpg') },
//   // { id: '12', source: require('../images/22.jpg'), source1: require('../images/52.jpg') },
//   // { id: '13', source: require('../images/23.jpg'), source1: require('../images/53.jpg') },
//   // { id: '14', source: require('../images/24.jpg'), source1: require('../images/54.jpg') },

  
// ];

// const ImageFold = () => {
//   const foldValues = useRef(data.map(() => new Animated.Value(2))).current;

//   const foldImage = (index) => {
//     const currentValue = foldValues[index]._value === 0 ? 1 : 0;
//     Animated.timing(foldValues[index], {
//       toValue: currentValue,
//       duration: 2000,
//       useNativeDriver: true,
//     }).start();
//   };

//   useEffect(() => {
//     // Reset folding animation when new items are rendered
//     foldValues.forEach((value) => {
//       value.setValue(0);
//     });
//   }, [data]);

//   const renderItem = ({ item, index }) => {
//     const topFold = foldValues[index].interpolate({
//       inputRange: [0, 1],
//       outputRange: ['0deg', '-90deg'],
//     });

//     const bottomFold = foldValues[index].interpolate({
//       inputRange: [0, 1],
//       outputRange: ['0deg', '90deg'],
//     });

//     return (
//       <TouchableWithoutFeedback onPress={() => foldImage(index)}>
//         <View style={styles.imageContainer}>
//           <Animated.View style={[styles.imageHalf, styles.topHalf, { transform: [{ rotateX: bottomFold }] }]}>
//             <Image source={item.source} style={styles.image} />
//           </Animated.View>
//           {/* <Animated.View style={[styles.imageHalf1, styles.bottomHalf, { transform: [{ rotateX: bottomFold}] }]}>
//             <Image source={item.source1} style={styles.image} />
//           </Animated.View> */}
//         </View>
//       </TouchableWithoutFeedback>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={data}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         pagingEnabled
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
  
//   },
//   imageContainer: {
//     width: screenWidth,
//     height: screenHeight,
//     overflow: 'hidden',
  
//   },
//   imageHalf: {
//     width: '100%',
//     height: '100%',
//     backfaceVisibility: 'visible',
//   },

//   topHalf: {
//     position: 'absolute',
//     top: 0,
//     zIndex: 1,
//   },
//   bottomHalf: {
//     position: 'absolute',
//     bottom: 0,
//     zIndex: 0,
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
// });

// export default ImageFold;




import React, { useRef, useState } from 'react';
import { View, Image, StyleSheet, Animated, Dimensions, TouchableWithoutFeedback } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const initialData = [
  { id: '1', source: require('../images/71.jpg') },
  { id: '2', source: require('../images/72.jpg') },
  { id: '3', source: require('../images/73.jpg') },
  { id: '4', source: require('../images/74.jpg') },
  { id: '5', source: require('../images/75.jpg') },
  { id: '6', source: require('../images/76.jpg') },
  { id: '7', source: require('../images/77.jpg') },
  { id: '8', source: require('../images/78.jpg') },
  { id: '9', source: require('../images/79.jpg') },
  { id: '10', source: require('../images/80.jpg') },
  { id: '11', source: require('../images/81.jpg') },
  { id: '12', source: require('../images/82.jpg') },
  { id: '13', source: require('../images/83.jpg') },
  { id: '14', source: require('../images/84.jpg') },
  { id: '15', source: require('../images/85.jpg') },
  { id: '16', source: require('../images/86.jpg') },
  { id: '17', source: require('../images/87.jpg') },
  { id: '18', source: require('../images/88.jpg') },
  { id: '19', source: require('../images/89.jpg') },
  { id: '20', source: require('../images/90.jpg') },
  { id: '21', source: require('../images/91.jpg') },
  { id: '22', source: require('../images/92.jpg') },
  { id: '23', source: require('../images/93.jpg') },
  { id: '24', source: require('../images/94.jpg') },
  { id: '25', source: require('../images/95.jpg') },
  { id: '26', source: require('../images/96.jpg') },
];

const ImageFold = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const foldValue = useRef(new Animated.Value(0)).current;

  const foldImage = () => {
    Animated.timing(foldValue, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % initialData.length);
        foldValue.setValue(0);
      }
    });
  };

  const bottomFold = foldValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });
  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={foldImage}>
        <View style={styles.imageContainer}>
          <Animated.View style={[styles.imageHalf, styles.topHalf, { transform: [{ rotateX:bottomFold  }] }]}>
            <Image source={initialData[currentIndex].source} style={styles.image} />
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: screenWidth,
    height: screenHeight,
    overflow: 'hidden',
  },
  imageHalf: {
    width: '100%',
    height: '100%',
    backfaceVisibility: 'visible',
  },
  topHalf: {
    position: 'absolute',
    top: 0,
    zIndex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});

export default ImageFold;


