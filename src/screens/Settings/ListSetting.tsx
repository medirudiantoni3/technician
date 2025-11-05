import React, { useState, useEffect, useCallback, useContext } from 'react';
import {
	StyleSheet,
	View,
	Text,
	Image,
	TouchableOpacity,
	ScrollView,
	ActivityIndicator,
	Linking,
	Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { useFonts } from 'expo-font';

// import NavBarBottom from "../component/NavBarBottom";
// import { API, IMAGE_API, authCheck, baseColor } from "../utils";

import examPhoto from '../assets/images/examPhoto.jpeg';
import navRight from '../assets/right.png';
import edit from '../assets/edit.png';
import list from '../assets/list.png';
import order from '../assets/order.png';
import promoCode from '../assets/promocard.png';
import user from '../assets/user.png';
import voucher from '../assets/voucher.png';
import web from '../assets/web.png';
import info from '../assets/info.png';
import shoppingbag from '../assets/shoppingbag.png';
import kupon from '../assets/ticket_64px.png';
import newkupon from '../assets/new_ticket_64px.png';
import chart from '../assets/chart.png';
import policy from '../assets/policy.png';
import performance from '../assets/performance_64px.png';
import { SocketContext } from '../../utils/socketContext';

// import star from "../assets/star.png";
const wait = (timeout) => {
	return new Promise((resolve) => setTimeout(resolve, timeout));
};
const SettingList = ({ navigation }) => {
	const { socket, setIsLogin } = useContext(SocketContext);
	const [loading, setLoading] = useState(false);
	const logout = async () => {
		Alert.alert('Perhatian', 'Apakah benar anda ingin log out ?', [
			{
				text: 'Batal',
				onPress: () => console.log('Cancel Pressed'),
				style: 'cancel',
			},
			{
				text: 'Oke',
				onPress: async () => {
					socket.emit('logout');
					setIsLogin(false);
					setLoading(true);
					await AsyncStorage.setItem('engineer', '');
					wait(3000).then(() => {
						setLoading(false);
						navigation.push('login');
					});
				},
			},
		]);
		// e.preventDefault();
	};
	return (
		<View style={{ paddingHorizontal: 20 }}>
			<TouchableOpacity

			// List Order
			>
				<View
					style={{
						...styles.accountList,
					}}
				>
					<View
						style={{
							...styles.row,
							alignItems: 'center',
						}}
					>
						<Icon
							name="list-alt"
							size={25}
							color="#3C3B3B"
							style={{ width: 35 }}
						/>
						<Text
							style={{
								fontFamily: 'poppinSemiBold',
								marginHorizontal: 10,
								fontSize: 15,
							}}
						>
							Pengaturan akun
						</Text>
					</View>
					<Icon name="chevron-right" size={15} />
				</View>
			</TouchableOpacity>
			<TouchableOpacity onPress={() => logout()}>
				<View
					style={{
						...styles.accountList,
					}}
				>
					<View
						style={{
							...styles.row,
							alignItems: 'center',
						}}
					>
						<Icon
							name="sign-out-alt"
							size={25}
							color="#3C3B3B"
							style={{ width: 35 }}
						/>
						<Text
							style={{
								fontFamily: 'poppinSemiBold',
								marginHorizontal: 10,
								fontSize: 15,
							}}
						>
							Log out
						</Text>
					</View>

					<Icon name="chevron-right" size={15} />
				</View>
			</TouchableOpacity>
		</View>
	);
};

export default SettingList;

const styles = StyleSheet.create({
	container: {
		flexDirection: 'column',
		width: '100%',
		height: '100%',
		// paddingHorizontal: 20,
		// paddingTop: 30,
	},
	row: {
		flexDirection: 'row',
		// justifyContent: "space-between",
		// backgroundColor: "red",
	},
	circle: {
		borderRadius: 75,
		width: 75,
		height: 75,
	},
	center: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	sb: {
		justifyContent: 'space-between',
	},
	ico: {
		width: 50,
		height: 50,
	},
	bold: {
		fontWeight: 'bold',
	},
	accountList: {
		flexDirection: 'row',
		paddingVertical: 10,
		borderColor: '#ddd',
		borderTopWidth: 1,
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	horizontal: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		padding: 10,
	},
});
