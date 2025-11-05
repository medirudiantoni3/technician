import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  Pressable,
  Dimensions,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from "react-native";
import { useFonts } from "expo-font";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/FontAwesome5";
import Moment from "moment";

import { authCheck, baseColor } from "../../utils";
import {
  getOrders,
  getOrdersByStatus,
} from "../../controllers/OrderController";
import search2 from "../../assets/search2.png";
import DebuggingScreen from "../../utils/View/DebuggingScreen";

const ListOrders = ({ navigation, route }) => {
  const [orders, setOrders] = useState([]);
  const [orderCount, setOrderCount] = useState([]);
  const [loading, setLoading] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [engineer, setEngineer] = useState([]);
  const [token, setToken] = useState("");
  const [orderStatus, setOrderStatus] = useState("scheduled");
  const [statusColor, setStatusColor] = useState("");
  const [debug, setDebug] = useState({ show: false, data: null });
  const [arrived, setArrived] = useState(0);
  const [pending, setPending] = useState(0);

  const statusScroll = useRef<any>(null);
  const [loaded] = useFonts({
    poppinBold: require("../../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../../assets/poppins/Poppins-Light.ttf"),
  });

  useEffect(() => {
    if (token != "") {
      setLoading(true);
      //   console.log("DATAS");
      getAllOrder();
      getOrderByStatus(orderStatus === "" ? "scheduled" : orderStatus);
      setLoading(false);
    }
  }, [token]);
  const onRefresh = useCallback(() => {
    console.log("TOKEN", token);
    if (token != "") {
      setLoading(true);

      getAllOrder();
      getOrderByStatus(orderStatus === "" ? "scheduled" : orderStatus);
      // setLoading(false);
      console.log("DATAS");
    }
  }, [token]);
  const getAllOrder = () => {
    // setLoading(true);
    console.log("GET ALL ORDER", token);
    getOrders(token).then((res) => {
      console.log("ALL ORDERS", res.data.orders);
      setOrderCount(res?.data?.orders);
      setLoading(false);
    });
  };
  const getOrderByStatus = (status = "scheduled") => {
    setLoading(true);
    // console.log('TOKEN', token);

    getOrdersByStatus(status, token).then((res) => {
      console.log("TICKET LIST", res.data);
      if (res?.data?.result?.length > 0) {
        setOrders([
          ...res.data.result.sort((a, b) =>
            Date.parse(a.updated_at) > Date.parse(b.updated_at)
              ? -1
              : Date.parse(a.updated_at) < Date.parse(b.updated_at)
              ? 1
              : 0
          ),
        ]);
        setLoading(false);
      } else {
        setOrders([]);
        setLoading(false);
      }
      setOrderStatus(status);
      let bgcolors;
      if (status === "pending") {
        bgcolors = "#ccc";
      } else if (status == "scheduled") {
        bgcolors = "#EAAB35";
      } else if (status == "ongoing") {
        bgcolors = "#1B65CA";
      }
      setStatusColor(bgcolors);
      getAllOrder();
      // wait(1000).then(() => {
      // setLoading(false);
      // });
    });
  };
  const get = async () => {
    await AsyncStorage.getItem("engineer").then((res) => {
      if (res) {
        // setIsLoggedin(true);
        const result = JSON.parse(res);
        console.log("LOGGED IN TRUE", result);
        // setPhoneNumber(result.user.mainPhone);
        setToken(result.token);
      }
    });
  };
  const checkAccounts = (phone) => {
    // console.log('PHONE', phone);
    authCheck({ phone: phone })
      .then((res) => setEngineer(res.data.engineer))
      .catch((err) => console.log(err));
  };

  const filterOrder = (st) => {
    return (
      orderCount &&
      orderCount.filter((oc) => {
        return oc.status === st;
      }).length
    );
  };
  useEffect(() => {
    if (token === "") {
      get();
    }
  }, [token]);

  useEffect(() => {
    if (route.params) {
      if (statusScroll.current) {
        // console.log("test", statusScroll.current);
        setTimeout(() => {
          statusScroll.current.scrollTo({
            x: (() => {
              var r = route.params.status;
              if (r == "working" || r == "end_working" || r == "finish")
                return 500;
              else return 0;
            })(),
            animated: true,
          });
          getOrderByStatus(route.params.status);
        }, 0);
      }
    }
  }, [route]);

  // useEffect(() => {
  // 	const unsubscribe = navigation.addListener('focus', () => {
  // 		getOrderByStatus(orderStatus !== '' ? orderStatus : 'pending');
  // 	});
  // }, [navigation]);

  const listRef = useRef<any>(null);
  const renderItem = ({ item, index, token, fonts }) => {
    // const rowId = { index };
    // console.log('Render Item');
    console.log("itemssssss", item);
    const price = 0;
    return (
      <Pressable
        style={{
          minWidth: Dimensions.get("window").width / 4,
          minHeight: 0,
          margin: 10,
          borderWidth: 0.3,
          borderColor: "#999",
          borderRadius: 5,
          zIndex: 10,
          // float: 'left',
          padding: 5,
          flexDirection: "row",
        }}
        key={index}
        onPress={() => {
          // if (item.payment.detail.status == "settlement") {
          navigation.navigate("detailOrder", {
            order: item,
            token: token,
          });
          // }
        }}
      >
        <View
          style={{
            borderRightWidth: 1,
            borderRightColor: "#ccc",
            width: 60,
            height: 60,
            alignItems: "center",
            justifyContent: "center",
            margin: 10,
          }}
        >
          <Text>{Moment(item.created_at).format("D")}</Text>
          <Text style={{ fontSize: 20 }}>
            {Moment(item.created_at).format("MM")}
          </Text>
          <Text>{Moment(item.created_at).format("Y")}</Text>
        </View>
        <View style={{ margin: 10 }}>
          <Text>Customer Name: {item.customer.fullName}</Text>
          <Text>Problem Type: {item.problemType}</Text>
          <Text>Problem Description: {item.description}</Text>
        </View>
        {/* {console.log("timedate", item.time.date)} */}
      </Pressable>
    );
  };

  return (
    <>
      {loading ? (
        <View style={[styles.container, styles.horizontal]}>
          <ActivityIndicator size="large" color={baseColor} />
        </View>
      ) : (
        <>
          {loaded && (
            <SafeAreaView style={styles.container}>
              <StatusBar
                backgroundColor={baseColor}
                translucent={false}
                barStyle={"light-content"}
              />
              <View
                style={{
                  paddingHorizontal: 20,
                  backgroundColor: baseColor,
                }}
              >
                <View //search
                  style={{
                    marginTop: 15,
                    marginBottom: 10,
                    flexDirection: "row",
                    alignItems: "center",
                    ...styles.bold,
                    width: "100%",
                    height: 40,
                    padding: 0,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: "#cccc",
                    backgroundColor: "#fff",
                  }}
                >
                  <Image
                    source={search2}
                    style={{
                      width: 30,
                      height: 30,
                      marginLeft: 10,
                    }}
                  />
                  <TextInput
                    style={{
                      marginLeft: 15,
                      fontSize: 15,
                      height: 40,
                      flex: 1,
                      color: "black",
                      fontFamily: "poppinRegular",
                    }}
                    placeholder={"Cari Order..."}
                  />
                </View>
              </View>
              <View //view button
                style={{
                  flexDirection: "row",
                  paddingHorizontal: 10,
                }}
              >
                <ScrollView
                  ref={statusScroll}
                  onScrollEndDrag={({ nativeEvent }) => {
                    // console.log("scroll", statusScroll.current.nativeEvent);
                    // statusScroll.current.scrollTo({
                    //   x: 100,
                    // });
                  }}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                >
                  <TouchableOpacity //diproses button
                    style={
                      orderStatus == "scheduled"
                        ? styles.buttonActive
                        : styles.buttonInActive
                    }
                    onPress={() => {
                      getOrderByStatus("scheduled");
                      setOrderStatus("scheduled");
                    }}
                  >
                    <Text
                      style={{
                        color: orderStatus == "scheduled" ? "#fff" : "#000",
                        fontSize: 14,
                        fontFamily: "poppinRegular",
                      }}
                    >
                      Diproses{" "}
                    </Text>
                    {filterOrder("scheduled") > 0 && (
                      <View style={styles.countOrderView}>
                        <Text style={styles.countOrder}>
                          {filterOrder("scheduled")}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity //ongoing
                    style={
                      orderStatus == "ongoing"
                        ? styles.buttonActive
                        : styles.buttonInActive
                    }
                    onPress={() => {
                      getOrderByStatus("ongoing");
                      setOrderStatus("ongoing");
                    }}
                  >
                    <Text
                      style={{
                        color: orderStatus == "ongoing" ? "#fff" : "#000",
                        fontSize: 14,
                        fontFamily: "poppinRegular",
                      }}
                    >
                      Berjalan{" "}
                      {filterOrder("ongoing") > 0 && (
                        <View style={styles.countOrderView}>
                          <Text style={styles.countOrder}>
                            {filterOrder("ongoing")}
                          </Text>
                        </View>
                      )}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity //tiba
                    style={
                      orderStatus == "arrived"
                        ? styles.buttonActive
                        : styles.buttonInActive
                    }
                    onPress={() => {
                      getOrderByStatus("arrived");
                      setOrderStatus("arrived");
                    }}
                  >
                    <Text
                      style={{
                        color: orderStatus == "arrived" ? "#fff" : "#000",
                        fontSize: 14,
                        fontFamily: "poppinRegular",
                      }}
                    >
                      Tiba{" "}
                      {filterOrder("arrived") > 0 && (
                        <View style={styles.countOrderView}>
                          <Text style={styles.countOrder}>
                            {filterOrder("arrived")}
                          </Text>
                        </View>
                      )}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity //dikerjakan
                    style={
                      orderStatus == "working"
                        ? styles.buttonActive
                        : styles.buttonInActive
                    }
                    onPress={() => {
                      getOrderByStatus("working");
                      setOrderStatus("working");
                    }}
                  >
                    <Text
                      style={{
                        color: orderStatus == "working" ? "#fff" : "#000",
                        fontSize: 14,
                        fontFamily: "poppinRegular",
                      }}
                    >
                      Dikerjakan{" "}
                      {filterOrder("working") > 0 && (
                        <View style={styles.countOrderView}>
                          <Text style={styles.countOrder}>
                            {filterOrder("working")}
                          </Text>
                        </View>
                      )}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity //dikirim button
                    style={
                      orderStatus == "end_working" ||
                      orderStatus == "correction"
                        ? styles.buttonActive
                        : styles.buttonInActive
                    }
                    onPress={() => {
                      getOrderByStatus("end_working");
                      setOrderStatus("end_working");
                    }}
                  >
                    <Text
                      style={{
                        color:
                          orderStatus == "end_working" ||
                          orderStatus == "correction"
                            ? "#fff"
                            : "#000",
                        fontSize: 14,
                        fontFamily: "poppinRegular",
                      }}
                    >
                      Menunggu Konfirmasi{" "}
                      {(filterOrder("end_working") > 0 ||
                        filterOrder("correction") > 0) && (
                        <View style={styles.countOrderView}>
                          <Text style={styles.countOrder}>
                            {filterOrder("end_working") +
                              filterOrder("correction")}
                          </Text>
                        </View>
                      )}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity //dikirim button
                    style={
                      orderStatus == "finish"
                        ? styles.buttonActive
                        : styles.buttonInActive
                    }
                    onPress={() => {
                      getOrderByStatus("finish");
                      setOrderStatus("finish");
                    }}
                  >
                    <Text
                      style={{
                        color: orderStatus == "finish" ? "#fff" : "#000",
                        fontSize: 14,
                        fontFamily: "poppinRegular",
                      }}
                    >
                      Selesai{" "}
                      {filterOrder("finish") > 0 && (
                        <View style={styles.countOrderView}>
                          <Text style={styles.countOrder}>
                            {filterOrder("finish")}
                          </Text>
                        </View>
                      )}
                    </Text>
                  </TouchableOpacity>
                </ScrollView>
              </View>

              {orders.length ? (
                <FlatList
                  style={{ backgroundColor: "#fff" }}
                  data={orders}
                  refreshControl={
                    <RefreshControl
                      refreshing={loading}
                      onRefresh={onRefresh}
                    />
                  }
                  ref={(ref): any => listRef}
                  renderItem={({ item, index }) =>
                    renderItem({
                      item,
                      index,
                      token: token,
                      fonts: {
                        font1: "poppinRegular",
                        font2: "poppinSemiBold",
                        font3: "poppinLight",
                      },
                    })
                  }
                  keyExtractor={(item, index) => index.toString()}
                  refreshing={true}
                />
              ) : (
                <View style={{ marginTop: 30 }}>
                  <Text
                    style={{
                      textAlign: "center",
                      fontSize: 13,
                      fontFamily: "poppinRegular",
                    }}
                  >
                    Data Tidak Ditemukan
                  </Text>
                </View>
              )}

              {debug.show && (
                <DebuggingScreen
                  show={true}
                  data={debug.data}
                  onClose={() => setDebug({ show: false, data: null })}
                />
              )}
            </SafeAreaView>
          )}
        </>
      )}
    </>
  );
};

export default ListOrders;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
  },
  circle: {
    borderRadius: 50,
    width: 50,
    height: 50,
  },
  countOrderView: {
    position: "absolute",
    backgroundColor: "red",
    padding: 3,
    minWidth: 20,
    width: 20,
    height: 20,
    borderRadius: 20,
    right: 7,
  },
  countOrder: {
    color: "#fff",
    fontSize: 9,
    textAlign: "center",
    fontFamily: "poppinRegular",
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
  accountList: {
    flexDirection: "row",
    paddingVertical: 10,
    borderColor: "#ddd",
    borderTopWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
  buttonActive: {
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
    borderWidth: 0.3,
    backgroundColor: baseColor,
    padding: 10,
    color: "#fff",
    borderRadius: 15,
    margin: 5,
  },
  buttonInActive: {
    alignItems: "center",
    borderWidth: 0.3,
    borderColor: baseColor,
    padding: 10,
    borderRadius: 15,
    margin: 5,
  },
  process: {
    position: "absolute",
    top: 3,
    right: 3,
    width: "15%",
    padding: 5,
    borderRadius: 5,
    backgroundColor: "#EAAB35",
  },
  processText: {
    textTransform: "capitalize",
    fontSize: 10,
    textAlign: "center",
  },
});
