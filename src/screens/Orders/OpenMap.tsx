import React, {
    useState,
    useEffect,
    useCallback,
    useRef,
    createRef,
} from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    ActivityIndicator,
    Dimensions,
    Alert,
} from "react-native";
import MapView, {
    Marker,
    AnimatedRegion,
    Polyline,
    PROVIDER_GOOGLE,
} from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";
import Icon from "react-native-vector-icons/FontAwesome5";
import * as Location from "expo-location";
import ActionSheet from "react-native-actions-sheet";

import { BottomSheet } from "./BottomSheet";
import {
    updateStatusOrder,
    getOrderById,
} from "../../controllers/OrderController";
import { updateLocation } from "../../controllers/TechnicianController";
import { baseColor } from "../../utils";

const actionSheetRef = createRef<any>();
const wait = (timeout) => {
    return new Promise((resolve) => setTimeout(resolve, timeout));
};
const { width, height } = Dimensions.get("window");
const LATITUDE_DELTA = 0.009;
const LONGITUDE_DELTA = 0.009;
const LATITUDE = 37.78825;
const LONGITUDE = -122.4324;
const OpenMap = ({ route, navigation }) => {
    const GOOGLE_MAPS_APIKEY = "AIzaSyBSsPrc2tC9DfleTfMnvks5CrEtd2oOSTY";
    let actionSheet;
    const { data, token } = route.params;
    const id = data._id;
    const [order, setOrder] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [showBottomSheet, setShowBottomSheet] = useState(false);
    const [lat, setLat] = useState(0);
    const [long, setLong] = useState(0);
    const [distance, setDistance] = useState([]);
    const [renderDistance, setRenderDistance] = useState(false);
    const [distanceTravelled, setDistanceTravelled] = useState(0);
    const [routeCoordinates, setRouteCoordinates] = useState([]);
    const [coordinate, setCoordinate] = useState();
    // new AnimatedRegion({
    //     latitude: LATITUDE,
    //     longitude: LONGITUDE,
    // })
    // let lat = 0;
    // let long = 0;
    const [currentLocation, setCurrentLocation] = useState<any>({
        latitude: "",
        longitude: "",
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });
    const [longitude, setLongitude] = useState();
    const onRefresh = useCallback(() => {
        setLoading(true);
        getOrderById({ id, token }).then((res) => {
            console.log("GET DATA", res.data);
            setOrder(res.data.orders);
        });
        wait(2000).then(() => {
            setLoading(false);
            // console.log('DATAS', data);
        });
    }, []);
    const hide = () => {
        setShowBottomSheet(false);
    };
    const handleProcess = () => {
        // process
        Alert.alert(
            "Terima Orderan",
            "Pastikan detail kendala dan produk sudah kamu kuasai, supaya pekerjaan menjadi lebih mudah dan hasilnya BAGUS",
            [{ text: "OK", onPress: () => sendProcess() }]
        );
    };
    const sendProcess = () => {
        const dat = { order_id: data.order_id, status: "process" };
        updateStatusOrder({ dat, token })
            .then((res) => {
                console.log("SUCCESS UPDATE ORDER", res.data);
                onRefresh();
                // navigation.push('detailOrder', { order: res.data });
            })
            .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    };
    const handleOnGoing = () => {
        // process
        Alert.alert(
            "Menuju Lokasi",
            "Pastikan anda sampai tepat waktu dari waktu yang dijadwalkan supaya ratingmu menjadi BAGUS",
            [{ text: "OK", onPress: () => sendOnGoing() }]
        );
    };
    const sendOnGoing = () => {
        const dat = { order_id: data.order_id, status: "ongoing" };
        updateStatusOrder({ dat, token })
            .then((res) => {
                console.log("SUCCESS UPDATE ORDER", res.data);
                onRefresh();
            })
            .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    };

    // const getOrder = () => {
    // 	getOrderById({ id, token })
    // 		.then((res) => {
    // 			console.log('GET ORDER BY ID', res.data.orders);
    // 			setLoading(false);
    // 			setOrder(res.data.orders);
    // 		})
    // 		.catch((err) => console.log('ERROR GET ORDER BY ID', err.message));
    // };
    useEffect(() => {
        setLoading(true);
        onRefresh();
    }, []);
    useEffect(() => {
        getLocation();
    }, []);
    useEffect(() => {
        if (order.address) {
            setLat(order.address.coordinates.latitude);
            setLong(order.address.coordinates.longitude);
        }
    }, [order]);
    const getLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            alert("Permission to access location was denied");
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setCurrentLocation({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.04,
            longitudeDelta: 0.04,
        });
        const position = {
            position: {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            },
        };

        updateLocation({
            token: token,
            data: position,
        });
    };

    const destination = { latitude: lat, longitude: long };
    const origin = {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
    };
    console.log("DEST", destination);
    console.log("ORIG", origin);
    console.log("ORDER", lat, long);
    const mapView = useRef();
    const marker = useRef();
    return (
        <View style={{ width: "100%", height: "100%" }}>
            {!loading ? (
                <View>
                    <MapView
                        region={{
                            latitude: lat,
                            longitude: long,
                            latitudeDelta: 0.04,
                            longitudeDelta: 0.04,
                        }}
                        style={{ width: "100%", height: "100%" }}
                        showsUserLocation={true}
                        userLocationUpdateInterval={10000}
                        userLocationFastestInterval={10000}
                        loadingEnabled={true}
                        followsUserLocation={true}
                        userLocationPriority="high"
                        showsMyLocationButton={true}
                        // onUserLocationChange={() => getLocation()}
                    >
                        <Marker coordinate={origin} />
                        <Marker coordinate={destination} />
                        <MapViewDirections
                            lineDashPattern={[3]}
                            lineCap="square"
                            lineJoin="bevel"
                            origin={origin}
                            destination={destination}
                            apikey={GOOGLE_MAPS_APIKEY}
                            strokeColor={baseColor}
                            strokeWidth={5}
                            // timePrecision={"now"}
                            resetOnChange={true}
                            onStart={(params) => {
                                console.log(
                                    `Started routing between "${params.origin}" and "${params.destination}"`
                                );
                            }}
                            // onReady={(result) => {
                            //     if (renderDistance) {
                            //         const tempDistance = distance;
                            //         tempDistance.splice(i, 1, result.distance);
                            //         setDistance([...tempDistance]);
                            //         setRenderDistance(false);
                            //     }
                            // }}
                        />
                    </MapView>

                    <View
                        style={{
                            position: "absolute",
                            bottom: 0,
                            alignItems: "center",
                            width: "100%",
                            borderTopRightRadius: 20,
                            borderTopLeftRadius: 20,
                            minHeight: 50,
                            zIndex: 5,
                            backgroundColor: "#fff",
                        }}
                    >
                        <View
                            style={{
                                width: "100%",
                                alignItems: "center",
                                zIndex: 5,
                            }}
                        >
                            {!showBottomSheet && (
                                <Pressable
                                    style={{
                                        padding: 5,
                                    }}
                                    onPress={() => {
                                        actionSheetRef.current?.setModalVisible();
                                    }}
                                >
                                    <Icon
                                        name="chevron-up"
                                        size={30}
                                        color={baseColor}
                                    />
                                </Pressable>
                            )}
                        </View>
                    </View>

                    <ActionSheet
                        ref={actionSheetRef}
                        gestureEnabled={true}
                        initialOffsetFromBottom={1}
                        // bottomOffset={true}
                        extraScroll={2}
                        headerAlwaysVisible={true}
                    >
                        {/* <View
							style={{
								width: '100%',
								alignItems: 'center',
							}}
						>
							{showBottomSheet && (
								<Pressable
									style={{
										padding: 7,
										borderRadius: 10,
										// marginBottom: -30,
									}}
									onPress={hide}
								>
									<Icon name="chevron-down" size={30} color={baseColor} />
								</Pressable>
							)}
						</View> */}
                        <View style={styles.bottomSheetContent}>
                            {data.status === "pending" && (
                                <Pressable
                                    style={styles.bottomSheetCloseButton}
                                    onPress={() => handleProcess()}
                                >
                                    <Text style={styles.buttonText}>
                                        Proses Orderan
                                    </Text>
                                </Pressable>
                            )}
                            {data.status === "process" && (
                                <Pressable
                                    style={styles.bottomSheetCloseButton}
                                    onPress={() => {
                                        handleOnGoing();
                                    }}
                                >
                                    <Text style={styles.buttonText}>
                                        Menuju Lokasi
                                    </Text>
                                </Pressable>
                            )}
                            {data.status === "ongoing" && (
                                <Pressable
                                    style={styles.bottomSheetCloseButton}
                                    onPress={() => {
                                        handleOnGoing();
                                    }}
                                >
                                    <Text style={styles.buttonText}>
                                        Sampai Lokasi
                                    </Text>
                                </Pressable>
                            )}
                            {data.status === "arrived" && (
                                <Pressable
                                    style={styles.bottomSheetCloseButton}
                                    onPress={() => {
                                        handleOnGoing();
                                    }}
                                >
                                    <Text style={styles.buttonText}>
                                        Mulai Pengerjaan
                                    </Text>
                                </Pressable>
                            )}
                            {data.status === "working" && (
                                <Pressable
                                    style={styles.bottomSheetCloseButton}
                                    onPress={() => {
                                        handleOnGoing();
                                    }}
                                >
                                    <Text style={styles.buttonText}>
                                        Selesai
                                    </Text>
                                </Pressable>
                            )}
                        </View>
                        <View
                            style={{
                                paddingHorizontal: 10,
                                flexDirection: "row",
                            }}
                        >
                            <View
                                style={{
                                    width: "40%",
                                    left: 0,
                                }}
                            >
                                <Text>Nama Konsumen</Text>
                                <Text>Alamat</Text>
                                <Text>Telepon</Text>
                                <Text>Kendala</Text>
                                <Text>Jarak</Text>
                            </View>

                            <View
                                style={{
                                    width: "60%",
                                    right: 0,
                                }}
                            >
                                <Text>{order.customer.fullName}</Text>
                                <Text>{order.address.position}</Text>
                                <Text>
                                    {order.customer.phone &&
                                        "+" + order.customer.phone}
                                </Text>
                                <Text>
                                    {order.detail[0].problem.name},{" "}
                                    {order.detail[0].problem_detail}
                                </Text>
                                <Text>{distance}</Text>
                            </View>
                        </View>
                    </ActionSheet>
                </View>
            ) : (
                <ActivityIndicator />
            )}
        </View>
    );
};

export default OpenMap;

const styles = StyleSheet.create({
    safeAreaView: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
    showButton: {
        marginTop: 48,
        padding: 16,
        backgroundColor: "mediumspringgreen",
        alignSelf: "center",
        borderRadius: 8,
    },
    buttonText: {
        // fontSize: 20,
        color: "white",
    },
    bottomSheetContent: {
        padding: 40,
        alignItems: "center",
        borderBottomColor: "#ccc",
        margin: 10,
        borderBottomWidth: 1,
    },
    bottomSheetText: {
        fontSize: 24,
        marginBottom: 80,
    },
    bottomSheetCloseButton: {
        padding: 10,
        elevation: 1,
        backgroundColor: baseColor,
        borderRadius: 8,
    },
});
