import React, {
  useEffect,
  useState,
  createRef,
  useRef,
  useContext,
} from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  Modal,
  TouchableOpacity,
  Platform,
  Animated,
  StatusBar,
} from "react-native";
import "react-native-gesture-handler";
import {
  NavigationContainer,
  NavigationContainerRef,
  useNavigation,
  useNavigationContainerRef,
} from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Provider } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/AntDesign";
import FA from "react-native-vector-icons/FontAwesome5";
import * as Notifications from "expo-notifications";
import { useFonts } from "expo-font";
import { initializeApp, getApps } from "firebase/app";
import Login from "./src/screens/Login";

import OTPVerification from "./src/screens/OTPVerification";
import OTPEmailVerification from "./src/screens/OTPEmailVerification";
import Profile from "./src/screens/Profile";
import ProductDetail from "./src/screens/Products/ProductDetail";

import Chat from "./src/screens/Chats/Chat";
import ChatDetailWithUser from "./src/screens/Chats/ChatDetail";
import ListOrders from "./src/screens/Orders/ListOrders";
import DetailOrder from "./src/screens/Orders/DetailOrder";
import OpenCameraBeforeWork from "./src/screens/Orders/OpenCameraBeforeWork";
import OpenMap from "./src/screens/Orders/OpenMap";
import Dashboard from "./src/screens/Dashboard/Dashboard";

import Reputation from "./src/screens/Reputation";
import Income from "./src/screens/Income";
import Partner from "./src/screens/Partner/Partner";
import DetailPartner from "./src/screens/Partner/DetailPartner";
import NotificationsScreen from "./src/screens/Notifications";

import { API, baseColor } from "./src/utils";

import { store } from "./src/redux";
import Notif from "./src/screens/Notifications";

import home from "./src/assets/icons/homes_100px.png";
import box from "./src/assets/icons/star_100px.png";
import list1 from "./src/assets/icons/list_view_100px.png";
import profile from "./src/assets/icons/user_100px.png";
import { SocketContext, SocketProvider } from "./src/utils/socketContext";
import SettingList from "./src/screens/Settings/ListSetting";
import Maps from "./src/screens/WebView/Maps";
import { fadeAnim, notifImage } from "./src/utils/lib";
import NoInternet from "@component/NoInternet";
import { registerForPushNotificationsAsync } from "@controllers/NotificationController";
import { moderateScale } from "@utils/responsive";
import { Home, Rank, Ranking, ReceiptText, User } from "iconsax-react-nativejs";

const Stack = createStackNavigator();

const firebaseConfig = {
  apiKey: "AIzaSyBRCrdhD9AXDs4EVv1QS7S-VZ3VLMr4p-M",
  authDomain: "service-hub-engineer.firebaseapp.com",
  projectId: "service-hub-engineer",
  storageBucket: "service-hub-engineer.firebasestorage.app",
  messagingSenderId: "565427335164",
  appId: "1:565427335164:android:f1286c1d7491b5acd48c79",
};
export default function App() {
  if (!getApps().length) {
    initializeApp(firebaseConfig);
  }
  const [fontsLoaded] = useFonts({
    poppinBold: require("./src/assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("./src/assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("./src/assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("./src/assets/poppins/Poppins-Light.ttf"),
  });

  return (
    <>
      <StatusBar backgroundColor={baseColor} />
      <SocketProvider>
        {fontsLoaded && (
          <Provider store={store}>
            <Navigator />
          </Provider>
        )}
      </SocketProvider>
    </>
  );
}
const BottomTab = createBottomTabNavigator<any>();

function BottomTabNavigator() {
  const navigation = useNavigation();
  const [fontsLoaded] = useFonts({
    poppinBold: require("./src/assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("./src/assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("./src/assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("./src/assets/poppins/Poppins-Light.ttf"),
  });
  const [showModalMenu, setShowModalMenu] = useState(false);
  return (
    <>
      {fontsLoaded && (
        <BottomTab.Navigator
          initialRouteName="Dashboard"
          id={undefined}
          screenOptions={{
            tabBarActiveTintColor: "#fff",
            tabBarInactiveTintColor: "#fff",
            // tabBarActiveBackgroundColor: "#fff",
            tabBarStyle: {
              backgroundColor: baseColor,
              height: 65,
              paddingTop: 5,
            },
            tabBarLabelStyle: {
              fontFamily: "poppinRegular",
            },
          }}
          backBehavior="history"
        >
          <BottomTab.Screen
            name="Dashboard"
            component={Dashboard}
            options={{
              headerShown: false,
              // unmountOnBlur: true,
              title: "Beranda",
              tabBarIcon: ({ color }) => <Home color={color} size={25} />,
            }}
          />

          <BottomTab.Screen
            name="orders"
            component={ListOrders}
            options={({ navigation }) => ({
              title: "Tiket",
              headerTitleStyle: {
                fontFamily: "poppinSemiBold",
                fontSize: moderateScale(16),
                color: "white",
              },
              headerStyle: { backgroundColor: baseColor },
              headerLeft: () => (
                <Pressable
                  onPress={() => navigation.navigate("Dashboard")}
                  accessible
                  accessibilityRole="button"
                  accessibilityLabel="Back"
                  style={{ marginLeft: 15 }}
                >
                  <Icon
                    size={20}
                    name={
                      Platform.OS === "android" ? "arrowleft" : "chevron-left"
                    }
                    style={{ color: "white" }}
                  />
                </Pressable>
              ),

              tabBarIcon: ({ color }) => (
                <ReceiptText size={25} color={color} />
              ),
            })}
          />
          <BottomTab.Screen
            name="reputations"
            component={Reputation}
            options={({ navigation }) => ({
              title: "Penilaian",
              headerTitleStyle: {
                fontFamily: "poppinSemiBold",
                fontSize: moderateScale(16),
                color: "white",
              },
              headerStyle: {
                backgroundColor: baseColor,
                elevation: 1,
              },
              headerLeft: () => (
                <Pressable
                  onPress={() => navigation.goBack()}
                  accessible
                  accessibilityRole="button"
                  accessibilityLabel="Back"
                  style={{ marginLeft: 15 }}
                >
                  <Icon
                    size={20}
                    name={"arrowleft"}
                    style={{ color: "white" }}
                  />
                </Pressable>
              ),

              tabBarIcon: ({ color }) => <Rank size={25} color={color} />,
            })}
          />
          <BottomTab.Screen
            name="profile"
            component={Profile}
            options={({ navigation }) => ({
              title: "Profil",
              headerTitleStyle: {
                fontFamily: "poppinSemiBold",
                fontSize: moderateScale(16),
                color: "white",
              },
              headerStyle: { backgroundColor: baseColor },
              headerLeft: () => (
                <Pressable
                  onPress={() => navigation.goBack()}
                  accessible
                  accessibilityRole="button"
                  accessibilityLabel="Back"
                  style={{ marginLeft: 15 }}
                >
                  <Icon
                    size={20}
                    name={"arrowleft"}
                    style={{ color: "white" }}
                  />
                </Pressable>
              ),
              headerRight: () => (
                <>
                  <TouchableOpacity onPress={() => setShowModalMenu(true)}>
                    <FA
                      name="ellipsis-v"
                      size={15}
                      color="white"
                      style={{ width: 35 }}
                    />
                  </TouchableOpacity>
                  {showModalMenu && (
                    <ModalMenu
                      handleClose={() => {
                        setShowModalMenu(false);
                      }}
                      navigation={navigation}
                    />
                  )}
                </>
              ),
              tabBarIcon: ({ color = "#fff" }) => (
                <User size={25} color={color} />
              ),
            })}
          />
        </BottomTab.Navigator>
      )}
    </>
  );
}

const ModalMenu = ({ handleClose, navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [phone, setPhone] = useState("");
  const [data, setData] = useState();
  const [token, setToken] = useState("token");
  const [show, setShow] = useState(false);

  // console.log("hhh", engineer);
  // console.log("pro", profile);

  return (
    <Modal animationType="fade" transparent={true} onRequestClose={handleClose}>
      <View
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",

          zIndex: 0,
        }}
        onTouchEnd={handleClose}
      />
      <View style={styles.modalView}>
        <TouchableOpacity
        // onPress={() => navigation.navigate("listRequestTechnician")}
        >
          <Text
            style={{
              fontFamily: "poppinRegular",
            }}
          >
            Manage Akun
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("settingList")}>
          <Text
            style={{
              fontFamily: "poppinRegular",
            }}
          >
            Setting
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

function TabBarIcon(props: {
  name: React.ComponentProps<any>["name"];
  color: string;
}) {
  return <Icon size={25} style={{ marginBottom: -3 }} {...props} />;
}
const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  menu: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    width: 100,
    right: 15,
  },
  row: {
    flexDirection: "row",
    padding: 0,
    justifyContent: "space-between",
  },
  centeredView: {
    marginTop: 5,
    zIndex: 0,
  },
  modalView: {
    // margin: 30,
    backgroundColor: "white",

    padding: 10,
    // bottom: 0,
    position: "absolute",
    top: "5%",
    right: "7%",
    // marginLeft: 180,
    maxHeight: 300,
    width: 160,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});

const Navigator = () => {
  const socketContext = useContext(SocketContext);
  const { setActiveScreen, appFocus } = socketContext;
  const notif = socketContext.notification;

  const [isLogin, setIsLogin] = useState(false);
  const [engineer, setEngineer] = useState<any>([]);
  const [opened, setOpened] = useState(false);

  // Notification
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState<any>(false);
  const notificationListener: any = useRef(null);
  const responseListener = useRef<Notifications.EventSubscription>(null);

  const iconRef = createRef();
  const get = async () => {
    await AsyncStorage.getItem("engineer").then((res) => {
      if (res) {
        setIsLogin(true);
        setEngineer(JSON.parse(res));
        // console.log("APP", engineer);
      } else {
        setIsLogin(false);
      }
    });
  };
  useEffect(() => {
    get();
  }, []);
  useEffect(() => {
    registerForPushNotificationsAsync(engineer).then((token) =>
      setExpoPushToken(token)
    );

    // This listener is fired whenever a notification is received while the app is foregrounded
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        setNotification(notification);
      });

    // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data as {
          toScreen?: any;
          params?: any;
        };

        if (data?.toScreen && navigationRef.current) {
          navigationRef.current.navigate(data.toScreen, data.params);
        }
      });
    return () => {
      notificationListener.current.remove();
      responseListener.current.remove();
    };
  }, []);

  const navigationRef = useRef<NavigationContainerRef<any>>(null);

  const positionAnim = useRef(new Animated.Value(-200)).current;
  const [showPopUp, setShowPopUp] = useState(false);
  const [popUpData, setPopUpData] = useState(null);

  // console.log('POPUP', popUpData);

  return (
    <>
      <NavigationContainer ref={navigationRef}>
        <NoInternet>
          <Stack.Navigator
            initialRouteName="home"
            id={undefined}
            // cardOverlayEnabled={true}
            // cardOverlay={true}
          >
            <Stack.Screen
              name="login"
              component={Login}
              options={{
                headerShown: false,
                // tabBarOnPress: (scene, jumptToIndex) => {
                // 	jumptToIndex(scene.index);
                // },
              }}
            />
            <Stack.Screen
              name="home"
              component={BottomTabNavigator}
              options={{
                headerShown: false,
                // tabBarOnPress: (scene, jumptToIndex) => {
                // 	jumptToIndex(scene.index);
                // },
              }}
            />
            <Stack.Screen
              name="otpVer"
              component={OTPVerification}
              options={{
                title: "Login",
              }}
            />
            <Stack.Screen
              name="otpEmailVer"
              component={OTPEmailVerification}
              options={{
                title: "Login",
              }}
            />

            {/* <Stack.Screen
						name="reputation"
						component={Reputation}
						options={{
							title: 'Reputasimu',
							headerTitleStyle: {
								fontFamily: 'poppinSemiBold',
								fontSize: moderateScale(16),
							},
						}}
					/> */}
            <Stack.Screen
              name="income"
              component={Income}
              options={{
                title: "Pendapatanmu",
                headerTitleStyle: {
                  fontFamily: "poppinSemiBold",
                  fontSize: moderateScale(16),
                },
              }}
            />
            <Stack.Screen
              name="partner"
              component={Partner}
              options={{
                title: "Partnermu",
                headerTitleStyle: {
                  fontFamily: "poppinSemiBold",
                  fontSize: moderateScale(16),
                },
              }}
            />
            <Stack.Screen
              name="detailPartner"
              component={DetailPartner}
              options={{ title: "Partnership Detail" }}
              // backBehavior="history"
            />
            <Stack.Screen
              name="detailOrder"
              component={DetailOrder}
              options={({ navigation, route }) => ({
                title: "Detail Tiket",
                headerTintColor: "#fff",
                headerTitleStyle: { marginLeft: 0 },
                headerStyle: {
                  backgroundColor: baseColor,
                },
                headerLeft: () => (
                  <Pressable
                    onPress={() => navigation.navigate("home")}
                    accessible
                    accessibilityRole="button"
                    accessibilityLabel="Back"
                    style={{ marginLeft: 15 }}
                  >
                    <Icon
                      size={20}
                      name={"arrowleft"}
                      style={{ color: "white" }}
                    />
                  </Pressable>
                ),
              })}
            />
            <Stack.Screen
              name="openCameraBeforeWork"
              component={OpenCameraBeforeWork}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="openMap"
              component={OpenMap}
              options={{
                title: "Maps",
                headerTintColor: "#fff",
                headerStyle: {
                  backgroundColor: "#0b9103",
                },
              }}
            />
            <Stack.Screen
              name="chats"
              component={Chat}
              options={{
                title: "Chat",
                headerTintColor: "white",
                headerTitleStyle: {
                  fontFamily: "poppinSemiBold",
                  fontSize: moderateScale(16),
                  color: "white",
                },
                headerStyle: { backgroundColor: baseColor },
              }}
            />
            <Stack.Screen
              name="detailChat"
              component={ChatDetailWithUser}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="settingList"
              component={SettingList}
              options={{
                title: "Pengaturan Akun",
                headerTitleStyle: {
                  fontFamily: "poppinSemiBold",
                  fontSize: moderateScale(16),
                },
              }}
            />
            <Stack.Screen name="webViewMap" component={Maps} />

            <Stack.Screen
              name="productDetail"
              component={ProductDetail}
              options={{
                title: "Detail Produk",
                headerTitleStyle: {
                  fontFamily: "poppinSemiBold",
                  fontSize: moderateScale(16),
                  color: "white",
                },
                headerStyle: { backgroundColor: baseColor },
                headerShown: true,
                headerTintColor: "white",
              }}
            />
            <Stack.Screen
              name="listNotification"
              component={Notif}
              options={{
                title: "List Notifikasi",
                headerTitleStyle: {
                  fontFamily: "poppinSemiBold",
                  fontSize: moderateScale(16),
                  color: "white",
                },
                headerStyle: { backgroundColor: baseColor },
                headerShown: true,
                headerTintColor: "white",
              }}
            />
          </Stack.Navigator>
        </NoInternet>
      </NavigationContainer>
      {showPopUp && (
        <Animated.View
          style={{
            top: positionAnim,
            width: "100%",
            minHeight: 50,
            position: "absolute",
            zIndex: 2,
            padding: 10,
          }}
        >
          <View
            style={{
              elevation: 5,
              borderRadius: 10,
              opacity: 1,
              backgroundColor: "#fff",
              height: "100%",
              padding: 10,
            }}
          >
            {(popUpData?.slice(0, 2) || []).map(
              (item: any, index: number, array: any) => (
                <TouchableOpacity
                  style={{
                    borderBottomWidth: index == array.length - 1 ? 0 : 1,
                    borderColor: "#bbb",
                    paddingVertical: 10,
                  }}
                  key={item.id}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                      source={notifImage(item.type)}
                      style={{
                        width: 15,
                        height: 15,
                        backgroundColor: "#ddd",
                        marginRight: 5,
                        borderRadius: 4,
                      }}
                    />
                    <Text style={{ fontWeight: "bold", marginBottom: 2 }}>
                      {item.title}
                    </Text>
                  </View>
                  <ContentFormat data={item.text} />
                </TouchableOpacity>
              )
            )}
            {popUpData?.length > 2 && (
              <Text style={{ fontWeight: "bold", color: baseColor }}>
                <Text style={{}}>+{popUpData.length - 2}</Text> pemberitahuan
                lainnya
              </Text>
            )}
          </View>
        </Animated.View>
      )}
    </>
  );
};

const ContentFormat = ({ data, size = 12 }) => {
  return (
    <View style={{ flex: 1 }}>
      {data.split("\n").map((text: any, index: number) => (
        <Text key={index}>
          {text.split("/").map((text) => (
            <Text
              style={{
                flexWrap: "wrap",
                fontSize: size,
                fontWeight: text.includes("*") ? "bold" : "normal",
              }}
            >
              {text.replace(/[*]/g, "")}
            </Text>
          ))}
        </Text>
      ))}
    </View>
  );
};
