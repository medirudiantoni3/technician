import React from 'react';
import { Text, ActivityIndicator } from 'react-native';
import { useFonts } from 'expo-font';

const CustomText = (type = "regular", ...props) => {
	let [fontsLoaded] = useFonts({
		'regular': require('../assets/fonts/FuturaPTMedium.otf'),
		'bold': require('../assets/fonts/FuturaPTBold.otf'),
		'light': require('../assets/fonts/FuturaPTLight.otf')

	});

	return (
		<>
			{!fontsLoaded ? (
				<ActivityIndicator />
			) : (
				<Text style={({ fontFamily: fontsLoaded[type] }, ...props.style)} {...props}>
					{props.children}
				</Text>
			)}
		</>
	);
};

export default CustomText;
