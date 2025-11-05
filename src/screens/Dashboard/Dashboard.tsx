import React, { useState, useEffect, useCallback } from "react";
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  Dimensions,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";

import { getOrders, getLastTicket } from "@controllers/DashboardController";
import { updateLocation } from "@controllers/TechnicianController";
import bgGreen from "@assets/images/wave.png";
import check from "@assets/icons/check_green_100px.png";

import { useFonts } from "expo-font";
import { authCheck, baseColor } from "@utils/index";
import Stats from "./components/Stats";
import LoadingIndicator from "@component/LoadingIndicator";
import { useFocusEffect } from "@react-navigation/core";
import Header from "./components/Header";
import LatestOrders from "./components/LatestOrders";
import { getNotifications } from "src/controllers/NotificationController";
import { moderateScale } from "@utils/responsive";

const Dashboard = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    poppinBold: require("../../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../../assets/poppins/Poppins-Light.ttf"),
  });
  const [token, setToken] = useState<any>();
  const [refreshing, setRefreshing] = useState(true);
  const [engineer, setEngineer] = useState<any>({});
  const [scheduledOrder, setScheduledOrder] = useState(0);
  const [onGoingOrder, setOnGoingOrder] = useState(0);
  const [arrivedOrder, setArrivedOrder] = useState(0);
  const [waitingConfirm, setWaitingConfirm] = useState(0);
  const [onWorkingOrder, setOnWorkingOrder] = useState(0);
  const [finishOrder, setFinishOrder] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [tickets, setTickets] = useState([]);
  const insets = useSafeAreaInsets();
  const getLocation = async (token) => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      return;
    }
    let location = await Location.getCurrentPositionAsync({});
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
  const get = async () => {
    setRefreshing(true);
    await AsyncStorage.getItem("engineer").then((res) => {
      if (res) {
        const t = JSON.parse(res);
        const phone = t?.engineer?.mainPhone;
        checkAccounts(phone);
      } else {
        console.log("LOGIN FALSE");
        navigation.navigate("login");
        setRefreshing(false);
      }
    });
  };
  const checkAccounts = async (phone: any) => {
    console.log("Check Account", phone);
    await authCheck({ phone: phone })
      .then(async (res) => {
        const token = res.data.token;
        setToken(token);
        getLocation(token);
        setEngineer(res.data.engineer);
        loadTicketLastTickets(token);
        await getNotifications(token).then((res) => {
          setNotifications(res.data.notif);
        });
        await getOrders(token).then((res) => {
          const orders = res.data.orders;
          const scheduledTickets: any = orders.filter(
            (ticket) => ticket.status === "scheduled"
          );
          setScheduledOrder(scheduledTickets.length);
          const onGoingTickets: any = orders.filter(
            (ticket) => ticket.status === "ongoing"
          );
          setOnGoingOrder(onGoingTickets.length);
          const arrived: any = orders.filter(
            (ticket) => ticket.status === "arrived"
          );
          setArrivedOrder(arrived.length);
          const onWorkingTickets: any = orders.filter(
            (ticket) => ticket.status === "working"
          );
          setOnWorkingOrder(onWorkingTickets.length);
          const waiting: any = orders.filter(
            (ticket) => ticket.status === "end_working"
          );
          setWaitingConfirm(waiting.length);
          const finishTickets: any = orders.filter(
            (ticket) => ticket.status === "finish"
          );
          setFinishOrder(finishTickets.length);
          setRefreshing(false);
        });
      })
      .catch((error) => {
        setRefreshing(false);
        console.log(error);
        navigation.navigate("login");
      });
  };
  const loadTicketLastTickets = (token: any) => {
    getLastTicket(token)
      .then((res) => {
        setTickets(res.data.result);
      })
      .catch((err) => console.log(err));
  };
  useFocusEffect(
    useCallback(() => {
      get();
    }, [])
  );
  useEffect(() => {
    get();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor={baseColor}
        translucent={false}
        barStyle={"light-content"}
      />

      {!refreshing ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Header
            engineer={engineer}
            navigation={navigation}
            notifications={notifications}
            token={token}
          />

          <View
            style={{
              width: "100%",
              padding: 10,
            }}
          >
            <Stats
              scheduledOrder={scheduledOrder}
              onGoingOrder={onGoingOrder}
              arrivedOrder={arrivedOrder}
              onWorkingOrder={onWorkingOrder}
              waitingConfirm={waitingConfirm}
              finishOrder={finishOrder}
              navigation={navigation}
              fontsLoaded={fontsLoaded}
              token={token}
            />

            <LatestOrders
              navigation={navigation}
              tickets={tickets}
              token={token}
            />
          </View>
        </ScrollView>
      ) : (
        <View style={[styles.container, styles.horizontal]}>
          <LoadingIndicator />
        </View>
      )}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },
  circle: {
    borderRadius: 70,
    width: 70,
    height: 70,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  sb: {
    justifyContent: "space-between",
  },
  ico: {
    width: 30,
    height: 30,
  },
  bold: {
    fontWeight: "bold",
  },

  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },

  textSmall: {
    fontSize: moderateScale(10),
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "100%",
  },
});
export default Dashboard;
