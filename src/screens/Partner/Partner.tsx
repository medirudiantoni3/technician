import React, { useState, useRef, useEffect } from 'react';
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
	ActivityIndicator,
	UIManager,
	findNodeHandle,
	SectionList,
} from 'react-native';
import { borderWidth, flexDirection, justifyContent } from 'styled-system';
import Icon from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getPartner } from '../../controllers/TechnicianController';
import { API, IMAGE_API, authCheck, baseColor } from '../../utils';
import { useFonts } from 'expo-font';

// import star from "../assets/star.png";
const wait = (timeout) => {
	return new Promise((resolve) => setTimeout(resolve, timeout));
};
const Partner = ({ navigation }) => {
	// const [showOption, setShowOption] = useState(false);
	const [list, setList] = useState([1]);
	const [tab, setTab] = useState('accepted');
	const [accepted, setAccepted] = useState([]);
	const [pending, setPending] = useState([]);
	const [status, setStatus] = useState<any>([]);
	const [loading, setLoading] = useState(true);
	const [phoneNumber, setPhoneNumber] = useState('');
	const [engineer, setTechnician] = useState({});
	const [token, setToken] = useState('');

	const [fontsLoaded] = useFonts({
		poppinBold: require('../../assets/poppins/Poppins-Bold.ttf'),
		poppinRegular: require('../../assets/poppins/Poppins-Regular.ttf'),
		poppinSemiBold: require('../../assets/poppins/Poppins-SemiBold.ttf'),
		poppinLight: require('../../assets/poppins/Poppins-Light.ttf'),
	});

	const getAllPartner = () => {
		setLoading(true);
		getPartner(token).then((res) => {
			setStatus(res.data);
			if (res.data.status == 'success') {
				// wait(500).then(() => {
				setLoading(false);
				// fontsLoaded;
				// });
			}
		});
	};

	console.log(status);
	const get = async () => {
		await AsyncStorage.getItem('engineer').then((res) => {
			if (res) {
				// setIsLoggedin(true);
				const result = JSON.parse(res);
				setPhoneNumber(result.engineer.mainPhone);
				setToken(result.token);
				// console.log('LOGGED IN TRUE', result.engineer);
			}
		});
	};
	const checkAccounts = (phone) => {
		// console.log('PHONE', phone);
		authCheck({ phone: phone })
			.then((res) => setTechnician(res.data.engineer))
			.catch((err) => console.log(err));
	};

	useEffect(() => {
		// console.log('LOADING');
		get();
	}, []);
	useEffect(() => {
		if (phoneNumber) {
			// console.log('USER PROFILE', user);
			const phone = phoneNumber;
			checkAccounts(phone);
			// setLoading(false);
		}
	}, [phoneNumber]);
	useEffect(() => {
		if (token) {
			getAllPartner();
		}
	}, [token]);
	const listRef = useRef<SectionList<any>>();
	const renderItem = ({ item, index }) => {
		const rowId = { index };

		return (
			<Pressable
				style={{
					minWidth: Dimensions.get('window').width / 4,
					minHeight: 0,
					margin: 10,
					borderWidth: 0.3,
					borderColor: '#999',
					borderRadius: 5,
					zIndex: 10,
					// float: "left",
					padding: 5,
					flexDirection: 'row',
				}}
				key={index}
				onPress={() => {
					if (tab !== 'accepted') {
						navigation.navigate('detailPartner', {
							partner: item,
							token: token,
						});
					}
				}}
			>
				<View style={{ padding: 5, width: '25%' }}>
					<Image
						source={{ uri: `${IMAGE_API}/${item.partnerImage}` }}
						style={{
							width: 80,
							height: 80,
							borderRadius: 80,
							borderWidth: 3,
							borderColor: baseColor,
						}}
					/>
				</View>
				<View style={{ padding: 5, width: '65%' }}>
					<Text style={{ fontFamily: 'poppinSemiBold' }}>
						Nama Toko: {item.storeName}
					</Text>
					<Text style={{ fontSize: 10, fontFamily: 'poppinLight' }}>
						Alamat: {item.addressStore.term}
					</Text>
					<Text style={{ fontFamily: 'poppinSemiBold', fontSize: 11 }}>
						Telepon: {item.phone}
					</Text>
				</View>
				{/* <View
					style={{
						position: 'absolute',
						right: 10,
						top: 10,
						width: '10%',
					}}
				>
					<Pressable onPress={() => openMenu()}>
						<Icon
							name="ellipsis-v"
							size={20}
							color="#000"
							style={{ textAlign: 'right' }}
							ref={(ref) => iconRef}
						/>
					</Pressable>
				</View> */}
			</Pressable>
		);
	};
	const ViewAccepted = () => {
		// console.log('ACCEPTEDSSS', status.accepted);
		return (
			<>
				{fontsLoaded && (
					<View>
						{status.accepted.length ? (
							<FlatList
								style={{ backgroundColor: '#fff' }}
								data={status.accepted}
								ref={(ref) => listRef}
								renderItem={renderItem}
								keyExtractor={(item, index) => index.toString()}
							/>
						) : (
							<View
								style={{
									...styles.horizontal,
									alignItems: 'center',
								}}
							>
								<Text
									style={{
										textAlign: 'center',
										fontSize: 20,
										fontFamily: 'poppinSemiBold',
									}}
								>
									Tidak ada Partner
								</Text>
							</View>
						)}
					</View>
				)}
			</>
		);
	};
	const ViewPending = () => {
		// console.log('PENDING', status.pending);
		return (
			<>
				{fontsLoaded && (
					<View>
						{status.pending.length ? (
							<FlatList
								style={{ backgroundColor: '#fff' }}
								data={status.pending}
								ref={(ref) => listRef}
								renderItem={renderItem}
								keyExtractor={(item, index) => index.toString()}
							/>
						) : (
							<View
								style={{
									...styles.horizontal,
									alignItems: 'center',
								}}
							>
								<Text
									style={{
										textAlign: 'center',
										fontSize: 20,
										fontFamily: 'poppinSemiBold',
									}}
								>
									Tidak ada Partner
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
			{loading ? (
				<View style={[styles.container, styles.horizontal]}>
					<ActivityIndicator size="large" color={baseColor} />
				</View>
			) : (
				<View style={styles.container}>
					<View style={{ flexDirection: 'row', margin: 10 }}>
						<Pressable
							style={tab == 'accepted' ? styles.tabActive : styles.tab}
							onPress={() => {
								// getAllPartner();
								setTab('accepted');
							}}
						>
							<Text
								style={{
									color: tab == 'accepted' ? '#fff' : '#000',
									fontFamily: 'poppinLight',
									fontSize: 14,
								}}
							>
								Aktif{' '}
								{status?.accepted?.length && `(${status?.accepted?.length})`}
							</Text>
						</Pressable>
						<Pressable
							style={tab == 'pending' ? styles.tabActive : styles.tab}
							onPress={() => {
								// getAllPartner();
								setTab('pending');
							}}
						>
							<Text
								style={{
									color: tab == 'pending' ? '#fff' : '#000',
									fontFamily: 'poppinLight',
									fontSize: 14,
								}}
							>
								Pending{' '}
								{status?.pending?.length && `(${status?.pending?.length})`}
							</Text>
						</Pressable>
					</View>
					<View>{tab == 'accepted' ? <ViewAccepted /> : <ViewPending />}</View>
				</View>
			)}
		</>
	);
};

export default Partner;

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
	bold: {
		fontWeight: 'bold',
	},
	tab: {
		width: Dimensions.get('window').width / 2.22,
		alignItems: 'center',
		borderWidth: 0.3,
		borderColor: baseColor,
		padding: 10,
		borderRadius: 5,
		margin: 5,
	},
	tabActive: {
		width: Dimensions.get('window').width / 2.22,
		alignItems: 'center',
		borderWidth: 0.3,
		backgroundColor: baseColor,
		padding: 10,
		color: '#fff',
		borderRadius: 5,
		margin: 5,
	},
	horizontal: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		padding: 10,
	},
});
