import React from 'react';
import {
	StyleSheet,
	View,
	Text,
	TouchableOpacity,
	Image,
	ScrollView,
} from 'react-native';
import navRight from '../../assets/right.png';
import list from '../../assets/list.png';

import exProduct from '../../assets/images/exProduct.png';
const Order = ({ navigation }) => {
	return (
		<>
			<View style={styles.container}>
				<View // Nav Back
					style={{ ...styles.row, alignItems: 'center' }}
				>
					<TouchableOpacity>
						<Image
							source={navRight}
							style={{
								width: 30,
								height: 30,
								transform: [{ rotate: '180deg' }],
								marginRight: 5,
							}}
						/>
					</TouchableOpacity>
					<Text style={{ ...styles.bold, fontSize: 18 }}>
						Cheese Chicken, Citeureup
					</Text>
				</View>
				<ScrollView showsVerticalScrollIndicator={false}>
					<View // Content Container
						style={{ marginTop: 20, marginBottom: 20 }}
					>
						<View // Pickup from
						>
							<Text style={{ fontSize: 20 }}>Pickup dari</Text>
							<Text style={{ fontWeight: 'bold', fontSize: 20 }}>
								Jl. Mayor Oking No. 10, (Depan Puskesmas Citeureup)
							</Text>
						</View>
						<View // List of Items
							style={{ marginTop: 20 }}
						>
							<View // 1
								style={{
									...styles.row,
									width: '100%',
									height: 180,
									borderTopWidth: 1,
									borderColor: '#888',
									paddingVertical: 10,
								}}
							>
								<View // Left
									style={{
										height: '100%',
										justifyContent: 'space-between',
									}}
								>
									<View>
										<Text
											style={{
												fontSize: 20,
												fontWeight: 'bold',
											}}
										>
											Cheese Stack Burger
										</Text>
										<Text>Rp 26.800</Text>
									</View>
									<View>
										<TouchableOpacity
											style={{
												...styles.row,
												padding: 5,
												width: 140,
												borderRadius: 20,
												borderWidth: 1,
												borderColor: '#888',
												justifyContent: 'center',
												alignItems: 'center',
											}}
										>
											<Image
												source={list}
												style={{
													width: 30,
													height: 30,
												}}
											/>
											<Text
												style={{
													fontWeight: 'bold',
													fontSize: 20,
													color: '#888',
												}}
											>
												Catatan
											</Text>
										</TouchableOpacity>
									</View>
								</View>
								<View // Right
									style={{
										flex: 1,
										justifyContent: 'space-between',
										alignItems: 'flex-end',
									}}
								>
									<Image
										source={exProduct}
										style={{ width: 100, height: 100 }}
									/>
									<View // + -
										style={{
											...styles.row,
											alignItems: 'center',
										}}
									>
										<TouchableOpacity // +
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												+
											</Text>
										</TouchableOpacity>
										<Text
											style={{
												marginHorizontal: 5,
												fontSize: 18,
												fontWeight: 'bold',
											}}
										>
											1
										</Text>
										<TouchableOpacity // -
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												-
											</Text>
										</TouchableOpacity>
									</View>
								</View>
							</View>
							<View // 2
								style={{
									...styles.row,
									width: '100%',
									height: 180,
									borderTopWidth: 1,
									borderColor: '#888',
									paddingVertical: 10,
								}}
							>
								<View // Left
									style={{
										height: '100%',
										justifyContent: 'space-between',
									}}
								>
									<View>
										<Text
											style={{
												fontSize: 20,
												fontWeight: 'bold',
											}}
										>
											Cheese Stack Burger
										</Text>
										<Text>Rp 26.800</Text>
									</View>
									<View>
										<TouchableOpacity
											style={{
												...styles.row,
												padding: 5,
												width: 140,
												borderRadius: 20,
												borderWidth: 1,
												borderColor: '#888',
												justifyContent: 'center',
												alignItems: 'center',
											}}
										>
											<Image
												source={list}
												style={{
													width: 30,
													height: 30,
												}}
											/>
											<Text
												style={{
													fontWeight: 'bold',
													fontSize: 20,
													color: '#888',
												}}
											>
												Catatan
											</Text>
										</TouchableOpacity>
									</View>
								</View>
								<View // Right
									style={{
										flex: 1,
										justifyContent: 'space-between',
										alignItems: 'flex-end',
									}}
								>
									<Image
										source={exProduct}
										style={{ width: 100, height: 100 }}
									/>
									<View // + -
										style={{
											...styles.row,
											alignItems: 'center',
										}}
									>
										<TouchableOpacity // +
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												+
											</Text>
										</TouchableOpacity>
										<Text
											style={{
												marginHorizontal: 5,
												fontSize: 18,
												fontWeight: 'bold',
											}}
										>
											1
										</Text>
										<TouchableOpacity // -
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												-
											</Text>
										</TouchableOpacity>
									</View>
								</View>
							</View>
							<View // 2
								style={{
									...styles.row,
									width: '100%',
									height: 180,
									borderTopWidth: 1,
									borderColor: '#888',
									paddingVertical: 10,
								}}
							>
								<View // Left
									style={{
										height: '100%',
										justifyContent: 'space-between',
									}}
								>
									<View>
										<Text
											style={{
												fontSize: 20,
												fontWeight: 'bold',
											}}
										>
											Cheese Stack Burger
										</Text>
										<Text>Rp 26.800</Text>
									</View>
									<View>
										<TouchableOpacity
											style={{
												...styles.row,
												padding: 5,
												width: 140,
												borderRadius: 20,
												borderWidth: 1,
												borderColor: '#888',
												justifyContent: 'center',
												alignItems: 'center',
											}}
										>
											<Image
												source={list}
												style={{
													width: 30,
													height: 30,
												}}
											/>
											<Text
												style={{
													fontWeight: 'bold',
													fontSize: 20,
													color: '#888',
												}}
											>
												Catatan
											</Text>
										</TouchableOpacity>
									</View>
								</View>
								<View // Right
									style={{
										flex: 1,
										justifyContent: 'space-between',
										alignItems: 'flex-end',
									}}
								>
									<Image
										source={exProduct}
										style={{ width: 100, height: 100 }}
									/>
									<View // + -
										style={{
											...styles.row,
											alignItems: 'center',
										}}
									>
										<TouchableOpacity // +
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												+
											</Text>
										</TouchableOpacity>
										<Text
											style={{
												marginHorizontal: 5,
												fontSize: 18,
												fontWeight: 'bold',
											}}
										>
											1
										</Text>
										<TouchableOpacity // -
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												-
											</Text>
										</TouchableOpacity>
									</View>
								</View>
							</View>
							<View // 2
								style={{
									...styles.row,
									width: '100%',
									height: 180,
									borderTopWidth: 1,
									borderColor: '#888',
									paddingVertical: 10,
								}}
							>
								<View // Left
									style={{
										height: '100%',
										justifyContent: 'space-between',
									}}
								>
									<View>
										<Text
											style={{
												fontSize: 20,
												fontWeight: 'bold',
											}}
										>
											Cheese Stack Burger
										</Text>
										<Text>Rp 26.800</Text>
									</View>
									<View>
										<TouchableOpacity
											style={{
												...styles.row,
												padding: 5,
												width: 140,
												borderRadius: 20,
												borderWidth: 1,
												borderColor: '#888',
												justifyContent: 'center',
												alignItems: 'center',
											}}
										>
											<Image
												source={list}
												style={{
													width: 30,
													height: 30,
												}}
											/>
											<Text
												style={{
													fontWeight: 'bold',
													fontSize: 20,
													color: '#888',
												}}
											>
												Catatan
											</Text>
										</TouchableOpacity>
									</View>
								</View>
								<View // Right
									style={{
										flex: 1,
										justifyContent: 'space-between',
										alignItems: 'flex-end',
									}}
								>
									<Image
										source={exProduct}
										style={{ width: 100, height: 100 }}
									/>
									<View // + -
										style={{
											...styles.row,
											alignItems: 'center',
										}}
									>
										<TouchableOpacity // +
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												+
											</Text>
										</TouchableOpacity>
										<Text
											style={{
												marginHorizontal: 5,
												fontSize: 18,
												fontWeight: 'bold',
											}}
										>
											1
										</Text>
										<TouchableOpacity // -
											style={{
												width: 30,
												height: 30,
												borderWidth: 1,
												borderColor: 'green',
												borderRadius: 50,
												alignItems: 'center',
												justifyContent: 'center',
											}}
										>
											<Text
												style={{
													color: 'green',
													fontSize: 15,
													fontWeight: 'bold',
												}}
											>
												-
											</Text>
										</TouchableOpacity>
									</View>
								</View>
							</View>
						</View>
						<View // Total
							style={{
								height: 200,
								width: '100%',
								borderWidth: 1,
								borderColor: '#888',
								borderRadius: 10,
								paddingHorizontal: 10,
								marginTop: 20,
								justifyContent: 'space-between',
							}}
						>
							<View // Ringkasan
								style={{
									paddingVertical: 10,
									borderBottomWidth: 1,
									borderColor: '#888',
								}}
							>
								<Text style={{ fontWeight: 'bold', fontSize: 20 }}>
									Ringkasan Pembayaran
								</Text>
								<View
									style={{
										marginTop: 10,
										width: '100%',
										...styles.row,
										justifyContent: 'space-between',
									}}
								>
									<Text>Harga</Text>
									<Text>45.100</Text>
								</View>
							</View>
							<View // Total
								style={{
									...styles.row,
									width: '100%',
									justifyContent: 'space-between',
									paddingVertical: 10,
									borderBottomWidth: 1,
									borderColor: '#888',
									alignItems: 'center',
									flex: 1,
								}}
							>
								<Text style={{ ...styles.bold }}>Total Pembayaran</Text>
								<Text style={{ ...styles.bold }}>45.100</Text>
							</View>
							<TouchableOpacity // Rincian
								style={{
									...styles.row,
									width: '100%',
									justifyContent: 'space-between',
									alignItems: 'center',
									flex: 1,
									paddingVertical: 10,
								}}
							>
								<Text style={{ ...styles.bold, color: 'green' }}>
									Lihat rincian
								</Text>
								<Text style={{ ...styles.bold, color: 'green' }}>{'>'}</Text>
							</TouchableOpacity>
						</View>
					</View>
				</ScrollView>
			</View>
			<View // Bottom
				style={{
					position: 'absolute',
					bottom: 0,
					height: 100,
					width: '100%',
					backgroundColor: 'white',
					borderColor: '#888',
					borderTopWidth: 1,
					alignItems: 'center',
					justifyContent: 'center',
				}}
			>
				<TouchableOpacity
					style={{
						width: '80%',
						borderColor: 'green',
						borderWidth: 1,
						padding: 10,
						borderRadius: 20,
						alignItems: 'center',
					}}
				>
					<Text style={{ ...styles.bold, color: 'green' }}>Bayar Sekarang</Text>
				</TouchableOpacity>
			</View>
		</>
	);
};

export default Order;

const styles = StyleSheet.create({
	container: {
		flexDirection: 'column',
		width: '100%',
		height: '100%',
		paddingHorizontal: 20,
		paddingTop: 30,
	},
	row: {
		flexDirection: 'row',
	},
	bold: {
		fontWeight: 'bold',
	},
	sb: {
		justifyContent: 'space-between',
	},
});
