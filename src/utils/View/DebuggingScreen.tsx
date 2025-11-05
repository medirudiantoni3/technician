import React from 'react';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { paddingBottom } from 'styled-system';

import { baseColor } from '../../utils';

const DebuggingScreen = (props: {
	data: any;
	show: boolean;
	onClose: () => void;
}) => {
	const { data, show, onClose } = props;
	return (
		<>
			{show && (
				<View
					style={{
						backgroundColor: 'white',
						position: 'absolute',
						width: Dimensions.get('window').width,
						height: Dimensions.get('window').height,
					}}
				>
					<ScrollView>
						<Text
							style={{
								fontWeight: 'bold',
								fontSize: 20,
								textAlign: 'center',
							}}
						>
							Debugging
						</Text>
						<Text style={{ marginLeft: 20 }}>
							{JSON.stringify(data)
								.replace(/\\/g, '')
								.replace(/[%]/g, '\n\n')
								.replace(/{/g, '{\n\t')
								.replace(/}/g, '\n}')
								.replace(/,/g, ',\n\t')}
						</Text>
						<View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
							<TouchableOpacity
								onPress={onClose}
								style={{
									marginTop: 20,
									backgroundColor: baseColor,
									padding: 10,
									marginBottom: 50,
									alignItems: 'center',
									borderRadius: 10,
								}}
							>
								<Text style={{ color: 'white' }}>Close</Text>
							</TouchableOpacity>
						</View>
					</ScrollView>
				</View>
			)}
		</>
	);
};

export default DebuggingScreen;
