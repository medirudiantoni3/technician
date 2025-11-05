import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
	StyleSheet,
	View,
	Text,
	Image,
	TouchableOpacity,
	TextInput,
	ScrollView,
	FlatList,
	Dimensions,
	Pressable,
} from 'react-native';
import { borderWidth, flexDirection, justifyContent } from 'styled-system';
import Icon from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getAllProduct } from '../../controllers/ProductController';
import {
	getBalance,
	getOrdersByStatus,
} from '../../controllers/DashboardController';
import { useFonts } from 'expo-font';

const wait = (timeout) => {
	return new Promise((resolve) => setTimeout(resolve, timeout));
};

const Income = ({ navigation }) => {
	const [user, setUser] = useState<any>({});
	const [list, setList] = useState([1]);
	const [balance, setBalance] = useState({});
	const [orders, setOrders] = useState([]);
	const [orderCount, setOrderCount] = useState('');
	const [refreshing, setRefreshing] = useState(false);
	const [fontsLoaded] = useFonts({
		poppinBold: require('../../assets/poppins/Poppins-Bold.ttf'),
		poppinRegular: require('../../assets/poppins/Poppins-Regular.ttf'),
		poppinSemiBold: require('../../assets/poppins/Poppins-SemiBold.ttf'),
		poppinLight: require('../../assets/poppins/Poppins-Light.ttf'),
	});
	const onRefresh = useCallback(() => {
		get();
		setRefreshing(true);
		wait(1000).then(() => {
			setRefreshing(false);
		});
	}, []);
	const get = async () => {
		await AsyncStorage.getItem('engineer').then((res) => {
			if (res) {
				const t = JSON.parse(res);
				console.log('USER on Dashboard', t);
				// const phone = t?.engineer?.mainPhone;
				// checkAccounts(phone);

				setUser(t);
			} else {
				// console.log('LOGIN FALSE');
				navigation.navigate('login');
			}
		});
	};
	useEffect(() => {
		if (user.engineer) {
			const data = {
				role: user.engineer.role,
				account_id: user.engineer?._id,
			};
			getBalance(data, user.token).then((res) => {
				setBalance(res.data);
			});
			getOrdersByStatus('end', user.token).then((res) => {
				setOrderCount(res.data.orders.length);
				setOrders(res.data.orders);
			});
		}
	}, [user]);
	useEffect(() => {
		setRefreshing(true);
		onRefresh();
	}, []);
	useEffect(() => {
		const unsubscribe = navigation.addListener('focus', () => {
			onRefresh();
		});
	}, [navigation]);
	const listRef = useRef<SectionList<any>>();
	const renderItem = ({ item, index }) => {
		const rowId = { index };

		return (
			<>
				{fontsLoaded && (
					<View
						style={{
							minWidth: Dimensions.get('window').width / 4,
							minHeight: 0,
							margin: 10,
							borderWidth: 0.3,
							borderColor: '#999',
							borderRadius: 5,
							zIndex: 10,
							float: 'left',
							padding: 5,
						}}
						key={index}
					>
						{item == 1 ? (
							<View style={{ padding: 5 }}>
								<Text style={{ fontFamily: 'poppinSemiBold' }}>
									Belum ada riwayat
								</Text>
							</View>
						) : (
							<View style={{ padding: 5 }}>
								<Text style={{ fontFamily: 'poppinSemiBold' }}>
									Rp
									{item.total_price
										.toFixed(0)
										.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}
								</Text>
								<Text
									style={{
										fontSize: 11,
										fontFamily: 'poppinLight',
									}}
								>
									Order ID {item.order_id}
								</Text>
								<Text
									style={{
										fontFamily: 'poppinSemiBold',
										fontSize: 11,
									}}
								>
									Tanggal {item.created_at}
								</Text>
							</View>
						)}
					</View>
				)}
			</>
		);
	};
	return (
		<>
			{fontsLoaded && (
				<View style={styles.container}>
					<View style={{ paddingHorizontal: 20 }}>
						<View //search
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								width: '100%',
								padding: 10,
								borderRadius: 5,
								borderWidth: 1,
								borderColor: '#cccc',
							}}
						>
							<View style={{ width: '50%' }}>
								<View style={{ flexDirection: 'row' }}>
									<Text
										style={{
											fontSize: 30,
											fontWeight: 'bold',
										}}
									>
										Rp
									</Text>
									<Text
										style={{
											fontSize: 25,
											marginTop: 7,
											fontFamily: 'poppinRegular',
										}}
									>
										{balance.balance}
									</Text>
								</View>
							</View>
							<View style={{ width: '50%', alignItems: 'center' }}>
								<Text
									style={{
										fontSize: 25,
										fontFamily: 'poppinRegular',
									}}
								>
									{orderCount}
								</Text>
								<Text style={{ fontFamily: 'poppinLight' }}>Order</Text>
							</View>
							{/* <Pressable
							style={{
								width: '25%',
								alignItems: 'center',
								backgroundColor: baseColor,
								padding: 5,
								borderRadius: 10,
								elevation: 5,
							}}
						>
							<Icon name="arrow-down" size={30} color="#fff" />
							<Text style={{ color: '#fff', fontSize: 12 }}>Tarik Dana</Text>
						</Pressable> */}
						</View>
					</View>
					<View style={{ margin: 10 }}>
						<Text
							style={{
								marginLeft: 10,
								fontFamily: 'poppinSemiBold',
							}}
						>
							Riwayat Pendapatan:
						</Text>
						<FlatList
							style={{ backgroundColor: '#fff' }}
							data={orders.length ? orders : list}
							ref={(ref) => listRef}
							renderItem={renderItem}
							keyExtractor={(item, index) => index.toString()}
						/>
					</View>
				</View>
			)}
		</>
	);
};

export default Income;

const styles = StyleSheet.create({
	container: {
		flexDirection: 'column',
		width: '100%',
		height: '100%',
		paddingTop: 10,
		backgroundColor: '#fff',
	},
	row: {
		flexDirection: 'row',
	},
	circle: {
		borderRadius: 50,
		width: 50,
		height: 50,
	},
	center: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	sb: {
		justifyContent: 'space-between',
	},
	ico: {
		width: 30,
		height: 30,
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
	modalView: {
		margin: 20,
		backgroundColor: 'white',
		borderRadius: 20,
		padding: 35,
		alignItems: 'center',
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 4,
		elevation: 5,
	},
});
