import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

import { baseColor } from '../../utils';
import productPhoto from '../../assets/images/MFP-E72525dn.jpg';

const ProductDetail = ({ route, navigation }) => {
	return (
		<View style={{ padding: 10, backgroundColor: 'white', height: '100%' }}>
			{route.params?.found && (
				<Text style={{ fontWeight: 'bold', marginLeft: 20 }}>
					Produk Ditemukan!
				</Text>
			)}
			<View
				style={{
					alignItems: 'center',
					justifyContent: 'center',
					margin: 20,
					borderRadius: 5,
					borderWidth: 0.3,
					borderColor: '#999',
					padding: 10,
					paddingBottom: 30,
				}}
			>
				<Image
					source={productPhoto}
					style={{ width: 200, height: 200, borderRadius: 5, marginBottom: 20 }}
				/>
				<Text style={{ fontSize: 14, fontWeight: 'bold' }}>
					HP LaserJet Pro MFP M428fdw
				</Text>
				<Text>SN: 8628-6389-1729</Text>
				<Text>Type: Monochrome</Text>
				<Text>Counter Meter: 10231</Text>
			</View>
			<View
				style={{
					flexDirection: 'row',
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				<Pressable
					style={{
						padding: 15,
						backgroundColor: baseColor,
						borderRadius: 5,
						marginRight: 10,
						flexDirection: 'row',
					}}
					onPress={() => navigation.navigate('createTicketFromBarcode')}
				>
					<Icon name="cogs" size={20} color="white" />
					<Text style={{ color: 'white', marginLeft: 10 }}>
						Request Perbaikan
					</Text>
				</Pressable>
				<Pressable
					style={{
						padding: 15,
						backgroundColor: 'green',
						borderRadius: 5,
						flexDirection: 'row',
					}}
					onPress={() => navigation.navigate('detailChat', { product: true })}
				>
					<Icon name="comments" size={20} color="white" />
					<Text style={{ color: 'white', marginLeft: 10 }}>Chat Dengan CS</Text>
				</Pressable>
			</View>
		</View>
	);
};

export default ProductDetail;
