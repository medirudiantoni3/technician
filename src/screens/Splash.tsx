import React from 'react';
import { View, Text, Image } from 'react-native';
import startScreen from '../assets/images/startScreen.png';

const Splash = () => {
	return (
		<>
			<Image
				style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
				source={startScreen}
			/>
		</>
	);
};

export default Splash;
