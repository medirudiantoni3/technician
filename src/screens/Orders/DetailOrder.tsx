import React, { useState, useCallback, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Pressable,
  RefreshControl,
  SafeAreaView,
  ActivityIndicator,
  BackHandler,
  Platform,
  Linking,
  Modal,
  FlatList,
  Dimensions,
} from "react-native";
import Moment from "moment";
import ActionSheet from "react-native-actions-sheet";
import Icon from "react-native-vector-icons/AntDesign";
import RadioGroup, { RadioButtonProps } from "react-native-radio-buttons-group";
import moment from "moment";
import "moment/locale/id";
import {
  updateStatusOrder,
  getOrderById,
  updateImageOrderStatus,
  refundBalance,
} from "../../controllers/OrderController";
import { IMAGE_API, baseColor, API, APIConfig, currency } from "../../utils";
import { useFonts } from "expo-font";
import Timer from "../../utils/View/Timer";
import LoadingIndicator from "@component/LoadingIndicator";
import { moderateScale } from "@utils/responsive";

const radioButtonsData: RadioButtonProps[] = [
  {
    id: "1", // acts as primary key, should be unique and non-empty string
    label: "Sedang Tidak Bekerja",
    value: "Sedang Tidak Bekerja",
  },
  {
    id: "2",
    label: "Jarak Terlalu Jauh",
    value: "Jarak Terlalu Jauh",
  },
  {
    id: "3",
    label: "Sedang Banyak Pekerjaan",
    value: "Sedang Banyak Pekerjaan",
  },
  {
    id: "4",
    label: "Permintaan Customer",
    value: "Permintaan Customer",
  },
];

const DetailOrders = ({ route, navigation }) => {
  const actionSheetRef = useRef<any>(null);
  const { order, token, photoBW, photoAW, items } = route.params;
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedRadio, setSelectedRadio] = useState("");
  const [radioButtons, setRadioButtons] =
    useState<RadioButtonProps[]>(radioButtonsData);
  function onPressRadioButton(radioButtonsArray: RadioButtonProps[]) {
    setRadioButtons(radioButtonsArray);
    setSelectedRadio(radioButtonsArray.find((e) => e.selected)?.value);
  }
  const [time, setTime] = useState(null);

  let id = "";
  if (order != undefined) {
    id = order._id;
  }
  if (items != undefined) {
    id = items.order_id;
  }
  const onRefresh = useCallback(() => {
    if (id != "") {
      setLoading(true);
      getOrderById({ id, token }).then((res) => {
        setData(res.data.orders);
        console.log("DATA", res.data);
        setLoading(false);
      });
    }
  }, [id]);
  useEffect(() => {
    onRefresh();
  }, []);
  useEffect(() => {
    const backAction = () => {
      navigation.navigate("orders");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);
  const [loaded] = useFonts({
    poppinBold: require("../../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../../assets/poppins/Poppins-Light.ttf"),
  });

  const check = async () => {
    await API.get(
      `/session/get-one?type=order&session_id=${data.detail[0].session_id}`,
      await APIConfig()
    )
      .then((res) => {
        // setTime()
        if (res.data.session) {
          let times = ~~(
            (Date.parse(res.data.session.end) -
              Date.parse(res.data.session.now)) /
            1000
          );
          console.log("TEST");
          if (times <= 0) {
            setTime(null);
            deleteSession();
            sendReject();
          } else {
            setTime(times);
          }
        }
      })
      .catch((err) => err);
  };

  const handleProcess = () => {
    // process
    Alert.alert(
      "Proses Tiket",
      "Pastikan detail kendala dan produk sudah kamu kuasai, supaya pekerjaan menjadi lebih mudah",
      [
        {
          text: "Tutup",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: "Terima",
          onPress: () => {
            sendProcess();
            console.log("Accept Pressed");
          },
        },
      ],
      {
        cancelable: true,
        onDismiss: () => console.log("Dismiss"),
      }
    );
  };

  const handleOnGoing = () => {
    // process
    Alert.alert(
      "Menuju Lokasi",
      "Pastikan anda sampai tepat waktu dari waktu yang dijadwalkan supaya ratingmu bagus",
      [
        {
          text: "Tutup",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        { text: "OK", onPress: () => sendOnGoing() },
      ],
      {
        cancelable: true,
        onDismiss: () => console.log("Dismiss"),
      }
    );
  };

  const sendDone = () => {
    const doneDate = new Date();
    const history = [
      {
        color: "green",
        children:
          "Ticket done by Technician at " +
          Moment(doneDate).format("DD MMMM YYYY HH:mm:ss"),
      },
    ];
    const dat = {
      order_id: data._id,
      customer: data.customer,
      status: "end_working",
      doneDate: doneDate,
      // afterWorkPhotos: photoAW.uri,
      history: history,
    };

    updateStatusOrder({ dat, token })
      .then((res) => {
        console.log("SUCCESS UPDATE ORDER send work", res.data);
        onRefresh();
      })
      .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    updateImageOrderStatus({ dat, token, type: "after" });
    setData({ ...data, dat });
    // setStatus('end_working');
  };

  const sendWorking = () => {
    const workingDate = new Date();
    const history = [
      {
        color: "green",
        children:
          "Technician start to resolve problem at " +
          Moment(workingDate).format("DD MMMM YYYY HH:mm:ss"),
      },
    ];
    const dat = {
      order_id: data._id,
      status: "working",
      workingDate: workingDate,
      beforeWorkPhotos: photoBW.uri,
      history: history,
    };

    updateStatusOrder({ dat, token })
      .then((res) => {
        console.log("SUCCESS UPDATE ORDER send work", res.data);
        onRefresh();
      })
      .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    updateImageOrderStatus({ dat, token, type: "before" })
      .then((res) => console.log(res.data))
      .catch((error) => console.log(error));
    setData({
      ...data,
      dat,
    });
    // setStatus('working');
  };

  const sendArrived = () => {
    const dt = new Date();
    const history = [
      {
        color: "green",
        children:
          "Technician arrived at customer location at " +
          Moment(dt).format("DD MMMM YYYY HH:mm:ss"),
      },
    ];
    const dat = {
      order_id: data._id,
      status: "arrived",
      message: "",
      history: history,
    };
    updateStatusOrder({ dat, token })
      .then((res) => {
        console.log("SUCCESS UPDATE ORDER", res.data);
        onRefresh();
      })
      .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    setData({
      ...data,
      status: "arrived",
    });
    // setStatus('arrived');
  };

  const sendProcess = () => {
    const dat = { order_id: data._id, status: "scheduled", message: "" };
    updateStatusOrder({ dat, token })
      .then((res) => {
        console.log("SUCCESS UPDATE ORDER", res.data);
        onRefresh();
        // navigation.push('detailOrder', { order: res.data });
      })
      .catch((err) => console.log("ERROR UPDATE ORDER", err.message));

    setData({
      ...data,
      status: "scheduled",
    });
    // setStatus('scheduled');
  };

  const sendOnGoing = () => {
    const dt = new Date();
    const history = [
      {
        color: "green",
        children:
          "Technician processed ticket at " +
          Moment(dt).format("DD MMMM YYYY HH:mm:ss"),
      },
      {
        color: "green",
        children:
          "Technician ongoing to Customer location at " +
          Moment(dt).format("DD MMMM YYYY HH:mm:ss"),
      },
    ];
    const dat = {
      order_id: data._id,
      status: "ongoing",
      message: "",
      history: history,
    };
    updateStatusOrder({ dat, token })
      .then((res) => {
        console.log("SUCCESS UPDATE ORDER", res.data);
        onRefresh();
      })
      .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    setData({
      ...data,
      status: "ongoing",
    });
    // setStatus('ongoing');
  };
  const handleReject = () => {
    // reject
    Alert.alert(
      "Tolak Orderan",
      "Menyerah bukan berarti kalah, jika skill kamu kurang bisa ikuti pelatihan di Service Hub, cek di profilmu ya!",
      [
        {
          text: "Tutup",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: "Tolak",
          onPress: () => {
            sendReject();

            console.log("Reject Pressed");
          },
        },
      ],
      {
        cancelable: true,
        onDismiss: () => console.log("Dismiss"),
      }
    );
  };

  const sendReject = () => {
    const dat = {
      order_id: data._id,
      status: "reject",
      message: selectedRadio,
    };
    console.log(dat);
    console.log("Token", token);
    refundBalance({ data, token });
    updateStatusOrder({ dat, token })
      .then((res) => {
        console.log("SUCCESS UPDATE ORDER", res.data);

        onRefresh();
      })
      .catch((err) => console.log("ERROR UPDATE ORDER", err.message));
    setData({
      ...data,
      status: "reject",
    });
  };

  const deleteSession = async () => {
    await API.delete(
      `/session/delete?session_id=${data.detail[0].session_id}`,
      await APIConfig()
    )
      .then((res) => {
        console.log("RES", res.data);
        res.data;
      })
      .catch((err) => {
        console.log("ERROR", err);
      });

    // setTime(0);
  };

  console.log("time", time);
  return (
    <>
      {loading ? (
        <View style={[styles.container, styles.horizontal]}>
          <LoadingIndicator />
        </View>
      ) : (
        <>
          <SafeAreaView style={styles.container}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl refreshing={loading} onRefresh={onRefresh} />
              }
            >
              {data.status === "scheduled" && (
                <View
                  style={{
                    flexDirection: "row",
                    padding: 5,
                    borderRadius: 10,
                    // justifyContent: "center",
                    backgroundColor: baseColor,
                    marginTop: 10,
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/rush-min.png")}
                    style={{ width: 80, height: 70 }}
                  />

                  <Text
                    style={{
                      marginLeft: 10,
                      width: "70%",
                      fontFamily: "poppinRegular",
                      color: "white",
                      fontSize: moderateScale(14),
                    }}
                  >
                    Pastikan kamu datang sesuai jadwal yang diminta oleh
                    pelanggan
                  </Text>
                </View>
              )}
              {data.status === "ongoing" && (
                <View
                  style={{
                    flexDirection: "row",
                    padding: 5,
                    borderRadius: 10,
                    // justifyContent: "center",
                    backgroundColor: baseColor,
                    marginTop: 10,
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/rush-min.png")}
                    style={{ width: 80, height: 70 }}
                  />

                  <Text
                    style={{
                      marginLeft: 10,
                      width: "80%",
                      fontFamily: "poppinRegular",
                      color: "white",
                    }}
                  >
                    Setelah kamu sampai dilokasi harap menekan tombol sampai
                    dibawah yaa..
                  </Text>
                </View>
              )}
              {data.status === "arrived" && (
                <View
                  style={{
                    flexDirection: "row",
                    padding: 5,
                    borderRadius: 10,
                    // justifyContent: "center",
                    backgroundColor: baseColor,
                    marginTop: 10,
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/take_photos.png")}
                    style={{ width: 80, height: 70 }}
                  />

                  <Text
                    style={{
                      width: "75%",
                      fontFamily: "poppinRegular",
                      color: "white",
                      marginLeft: -10,
                    }}
                  >
                    Sebelum servis difoto dulu masalahnya, error, atau
                    kerusakan..!
                  </Text>
                </View>
              )}
              {data.status === "working" && (
                <View
                  style={{
                    flexDirection: "row",
                    padding: 5,
                    borderRadius: 10,
                    // justifyContent: "center",
                    backgroundColor: baseColor,
                    marginTop: 10,
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/take_photos.png")}
                    style={{ width: 80, height: 70 }}
                  />

                  <Text
                    style={{
                      width: "75%",
                      fontFamily: "poppinRegular",
                      color: "white",
                      marginLeft: -10,
                    }}
                  >
                    Jangan lupa selesai servis difoto lagi ya hasil yang sudah
                    okee..!
                  </Text>
                </View>
              )}
              {data.status === "end_working" && (
                <View
                  style={{
                    flexDirection: "row",
                    padding: 5,
                    borderRadius: 10,
                    // justifyContent: "center",
                    backgroundColor: baseColor,
                    marginTop: 10,
                    width: "100%",
                    // alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/job_done.png")}
                    style={{ width: 80, height: 70 }}
                  />

                  <Text
                    style={{
                      width: "75%",
                      fontFamily: "poppinRegular",
                      color: "white",
                      marginLeft: 10,
                      fontSize: moderateScale(11),
                    }}
                    // numberOfLines={2}
                  >
                    Tiket telah selesai dikerjakan, pelanggan mendapat waktu 3
                    hari untuk evaluasi, jika dalam 3 hari tidak ada respon maka
                    Tiket ini akan selesai secara otomatis
                  </Text>
                </View>
              )}
              {data.status === "end" && (
                <View
                  style={{
                    flexDirection: "row",
                    padding: 5,
                    borderRadius: 10,
                    // justifyContent: "center",
                    backgroundColor: baseColor,
                    marginTop: 10,
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/congrats.png")}
                    style={{ width: 120, height: 70 }}
                  />

                  <Text
                    style={{
                      width: "65%",
                      fontFamily: "poppinRegular",
                      color: "white",

                      // fontSize:  moderateScale(11),
                      textAlign: "center",
                    }}
                    // numberOfLines={2}
                  >
                    Selamat kamu sudah menyelesaikan pekerjaanmu
                    {"\n"}
                    Dana sudah masuk kesaldomu ya..
                  </Text>
                </View>
              )}

              {loading ? (
                <View>
                  <ActivityIndicator />
                </View>
              ) : (
                <View style={{ marginTop: 20, marginBottom: 40 }}>
                  <View // status pesanan
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      borderBottomWidth: 1,
                      borderBottomColor: "#ccc",
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        fontSize: moderateScale(13),
                      }}
                    >
                      Customer : {data?.customer?.fullName}
                    </Text>
                  </View>
                  <View // inv, nama , tgl
                    style={{
                      paddingVertical: 15,
                      // borderBottomWidth: 1,
                      borderBottomColor: "#ccc",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text
                        style={{
                          color: "grey",
                          fontSize: moderateScale(13),
                          fontFamily: "poppinLight",
                        }}
                      >
                        Nomor Order
                      </Text>
                      <Text
                        style={{
                          fontSize: moderateScale(13),
                          fontFamily: "poppinLight",
                        }}
                      >
                        {data?.number}
                      </Text>
                    </View>
                    <View //nama
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text
                        style={{
                          color: "grey",
                          fontSize: moderateScale(13),
                          fontFamily: "poppinLight",
                        }}
                      >
                        Tanggal Order
                      </Text>
                      <Text
                        style={{
                          fontSize: moderateScale(13),
                          fontFamily: "poppinLight",
                        }}
                      >
                        {/* {dateFormat(
                                                    data.created_at,
                                                    "DD MMMM YYYY, Pukul hh:mm",
                                                    "id"
                                                )} */}
                        {moment(data.created_at).format("LLL")}
                      </Text>
                    </View>
                    {data.type == "chat" && (
                      <View //nama
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                        }}
                      >
                        <Text
                          style={{
                            color: "black",
                            fontSize: moderateScale(13),
                            fontFamily: "poppinBold",
                          }}
                        >
                          Waktu Order Berakhir
                        </Text>
                        {time > 0 && (
                          <Timer
                            styles={{
                              justifyContent: "flex-end",
                              marginTop: -5,
                            }}
                            duration={time}
                            onEnd={() => {
                              check();
                            }}
                          />
                        )}
                      </View>
                    )}
                    {data.type !== "chat" && (
                      <>
                        <View //tgl
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                          }}
                        >
                          <Text
                            style={{
                              color: "grey",
                              fontSize: moderateScale(13),
                              fontFamily: "poppinLight",
                            }}
                          >
                            Alamat Customer
                          </Text>
                          <Text
                            style={{
                              fontSize: moderateScale(13),
                              fontFamily: "poppinLight",
                            }}
                          >
                            Jakarta Timur
                          </Text>
                        </View>
                      </>
                    )}
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        fontWeight: "bold",
                      }}
                    >
                      Jenis Kerusakan:
                    </Text>
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        fontWeight: "bold",
                      }}
                    >
                      {" "}
                      {data.problemType}
                    </Text>
                  </View>
                  <View
                    style={{
                      justifyContent: "flex-start",
                      borderWidth: 1,
                      borderRadius: 10,
                      minHeight: 100,
                      borderColor: "#ccc",
                      backgroundColor: "#eee",
                      padding: 10,
                      marginVertical: 10,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        fontSize: moderateScale(13),
                      }}
                    >
                      Detail Permasalahan:
                    </Text>
                    <Text style={{ fontSize: moderateScale(18) }}>
                      {data.description}
                    </Text>
                  </View>

                  {data.images &&
                    data.images.map((image, i) => (
                      <View key={i}>
                        <Text
                          style={{
                            fontFamily: "poppinSemiBold",
                            fontWeight: "bold",
                            marginBottom: 10,
                          }}
                        >
                          Foto Kendala
                        </Text>
                        <Image
                          source={{
                            uri: `${IMAGE_API}/tickets/${image}`,
                          }}
                          style={{
                            marginHorizontal: 5,
                            borderRadius: 10,
                            width: 150,
                            height: 150,
                            backgroundColor: "#ddd",
                            marginBottom: 20,
                          }}
                        />
                      </View>
                    ))}
                  <View
                    style={{
                      flexDirection: "row",
                      margin: "auto",
                      right: 0,
                      left: 0,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {data.beforeWorkPhotos !== "null" && (
                      <View style={{ marginRight: 20 }}>
                        <Text
                          style={{
                            fontFamily: "poppinSemiBold",
                            fontWeight: "bold",
                            marginBottom: 10,
                          }}
                        >
                          Sebelum Pengerjaan
                        </Text>
                        <Image
                          source={{
                            uri: `${IMAGE_API}/tickets/${data.beforeWorkPhotos}`,
                          }}
                          style={{
                            marginHorizontal: 5,
                            borderRadius: 10,
                            width: 150,
                            height: 150,
                            backgroundColor: "#ddd",
                            marginBottom: 20,
                          }}
                        />
                      </View>
                    )}
                    {data.afterWorkPhotos !== "null" && (
                      <View>
                        <Text
                          style={{
                            fontFamily: "poppinSemiBold",
                            fontWeight: "bold",
                            marginBottom: 10,
                          }}
                        >
                          Sesudah Pengerjaan
                        </Text>
                        <Image
                          source={{
                            uri: `${IMAGE_API}/tickets/${data.afterWorkPhotos}`,
                          }}
                          style={{
                            marginHorizontal: 5,
                            borderRadius: 10,
                            width: 150,
                            height: 150,
                            backgroundColor: "#ddd",
                            marginBottom: 20,
                          }}
                        />
                      </View>
                    )}
                  </View>

                  {data.status === "arrived" && (
                    <View>
                      <Text
                        style={{
                          fontFamily: "poppinSemiBold",
                          fontSize: moderateScale(13),
                        }}
                      >
                        Foto sebelum mengerjakan
                      </Text>
                      <TouchableOpacity // foto sebelum mengerjakan
                        style={{ marginTop: 15 }}
                        onPress={() =>
                          navigation.push("openCameraBeforeWork", {
                            screen: "detailOrder",
                            section: "beforeWork",
                            order: order,
                            token,
                            // onRefresh,
                          })
                        }
                      >
                        {photoBW ? (
                          <Image
                            source={{
                              uri: photoBW?.uri,
                            }}
                            style={{
                              marginHorizontal: 5,
                              borderRadius: 10,
                              width: 100,
                              height: 100,
                              backgroundColor: "#ddd",
                            }}
                          />
                        ) : (
                          <Icon name="camera" size={100} color="#ccc"></Icon>
                        )}
                      </TouchableOpacity>
                      <Text
                        style={{
                          fontFamily: "poppinLight",
                          fontSize: moderateScale(12),
                        }}
                      >
                        Ambil gambar untuk dapat mengerjakan
                      </Text>
                    </View>
                  )}

                  {data.status === "working" && (
                    <View>
                      <Text
                        style={{
                          fontFamily: "poppinSemiBold",
                          fontSize: moderateScale(13),
                        }}
                      >
                        Foto sesudah mengerjakan
                      </Text>
                      <TouchableOpacity
                        style={{ marginTop: 15 }}
                        onPress={() =>
                          navigation.push("openCameraBeforeWork", {
                            screen: "detailOrder",
                            section: "afterWork",
                            order: order,
                            token,
                            // onRefresh,
                          })
                        }
                      >
                        {photoAW ? (
                          <Image
                            source={{
                              uri: photoAW.uri,
                            }}
                            style={{
                              marginHorizontal: 5,
                              borderRadius: 10,
                              width: 150,
                              height: 150,
                              backgroundColor: "#ddd",
                            }}
                          />
                        ) : (
                          <Icon name="camera" size={100} color="#ccc"></Icon>
                        )}
                      </TouchableOpacity>
                      <Text
                        style={{
                          fontFamily: "poppinLight",
                          fontSize: moderateScale(12),
                        }}
                      >
                        Ambil gambar untuk dapat mengerjakan
                      </Text>
                    </View>
                  )}

                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {data.status === "pending" && (
                      <>
                        <View //button proses order
                          style={{
                            marginVertical: 5,
                          }}
                        >
                          <TouchableOpacity onPress={() => handleProcess()}>
                            <View
                              style={{
                                borderWidth: 1,
                                alignItems: "center",
                                paddingVertical: 12,
                                borderRadius: 10,
                                backgroundColor: baseColor,
                                borderColor: "#ccc",
                                padding: 10,
                              }}
                            >
                              <Text
                                style={{
                                  fontFamily: "poppinSemiBold",
                                  color: "white",
                                  fontSize: moderateScale(14),
                                }}
                              >
                                Proses Tiket
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                      </>
                    )}
                    <ActionSheet
                      ref={actionSheetRef}
                      gestureEnabled={true}
                      // initialOffsetFromBottom={1}
                      // bottomOffset={true}
                      // extraScroll={2}
                      headerAlwaysVisible={true}
                    >
                      <View style={{ padding: 15 }}>
                        <Text
                          style={{
                            fontSize: moderateScale(20),
                            fontFamily: "poppinRegular",
                          }}
                        >
                          Alasan Penolakan
                        </Text>
                        <RadioGroup
                          containerStyle={{
                            flexWrap: "wrap",
                            left: 0,
                            marginBottom: 10,
                            flexDirection: "row",
                            // alignItems: 'left',
                          }}
                          radioButtons={radioButtons}
                          onPress={() => onPressRadioButton}

                          // style={{ fontSize: 90 }}
                        />
                        {/* <Text>{JSON.stringify(selectedRadio)}</Text> */}
                        {selectedRadio !== "" && (
                          <Pressable
                            style={{
                              backgroundColor: "#FE2727",
                              padding: 10,
                              borderRadius: 10,
                            }}
                            onPress={() => handleReject()}
                          >
                            <Text
                              style={{
                                color: "#fff",
                                textAlign: "center",
                                fontFamily: "poppinRegular",
                              }}
                            >
                              Submit
                            </Text>
                          </Pressable>
                        )}
                      </View>
                    </ActionSheet>
                    {data.status === "scheduled" && (
                      <>
                        <View //menuju lokasi
                          style={{
                            marginVertical: 5,
                          }}
                        >
                          <TouchableOpacity onPress={() => handleOnGoing()}>
                            <View
                              style={{
                                borderWidth: 1,
                                alignItems: "center",
                                paddingVertical: 11,
                                borderRadius: 10,
                                padding: 10,
                                backgroundColor: baseColor,
                                borderColor: "#ccc",
                              }}
                            >
                              <Text
                                style={{
                                  color: "white",
                                  fontSize: moderateScale(13),
                                  fontFamily: "poppinSemiBold",
                                }}
                              >
                                Berangkat ke lokasi
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                      </>
                    )}

                    {data.status === "ongoing" && (
                      <>
                        <View //sampai lokasi
                          style={{
                            marginVertical: 5,
                          }}
                        >
                          <TouchableOpacity onPress={() => sendArrived()}>
                            <View
                              style={{
                                borderWidth: 1,
                                alignItems: "center",
                                paddingVertical: 12,
                                padding: 10,
                                borderRadius: 10,
                                backgroundColor: baseColor,
                                borderColor: "#ccc",
                              }}
                            >
                              <Text
                                style={{
                                  fontSize: moderateScale(13),
                                  fontFamily: "poppinSemiBold",
                                  color: "white",
                                }}
                              >
                                Sampai
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                      </>
                    )}

                    {data.status === "arrived" && (
                      <>
                        <View //sampai lokasi
                          style={{
                            marginVertical: 10,
                          }}
                        >
                          {photoBW && (
                            <TouchableOpacity onPress={sendWorking}>
                              <View
                                style={{
                                  borderWidth: 1,
                                  alignItems: "center",
                                  paddingVertical: 12,
                                  borderRadius: 10,
                                  padding: 10,
                                  backgroundColor: baseColor,
                                  borderColor: "#ccc",
                                }}
                              >
                                <Text
                                  style={{
                                    fontSize: moderateScale(13),
                                    fontFamily: "poppinSemiBold",
                                    color: "white",
                                  }}
                                >
                                  Mulai Kerja
                                </Text>
                              </View>
                            </TouchableOpacity>
                          )}
                        </View>
                      </>
                    )}

                    {data.status === "working" && photoAW && (
                      <TouchableOpacity onPress={sendDone}>
                        <View
                          style={{
                            borderWidth: 1,
                            alignItems: "center",
                            paddingVertical: 12,
                            borderRadius: 10,
                            padding: 10,
                            backgroundColor: baseColor,
                            borderColor: "#ccc",
                          }}
                        >
                          <Text
                            style={{
                              fontSize: moderateScale(13),
                              fontFamily: "poppinSemiBold",
                              color: "white",
                            }}
                          >
                            Selesai Kerja
                          </Text>
                        </View>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              )}
            </ScrollView>
          </SafeAreaView>
        </>
      )}
    </>
  );
};

export default DetailOrders;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "92%",
    paddingHorizontal: 20,
    backgroundColor: "white",
  },
  row: {
    flexDirection: "row",
  },
  circle: {
    borderRadius: 50,
    width: 50,
    height: 50,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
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
});

{
  /* <View>
<Text
    style={{
        marginBottom: 5,
        fontSize:  moderateScale(13),
        fontFamily:
            "poppinLight",
    }}
>
    Jasa Servis
</Text>
{data.type !== "chat" && (
    <Text
        style={{
            marginBottom: 5,
            fontSize:  moderateScale(13),
            fontFamily:
                "poppinLight",
        }}
    >
        Biaya Jarak (Rp2000/km)
    </Text>
)}
<Text
    style={{
        borderTopWidth: 1,
    }}
>
    aaa
</Text>
<Text
    style={{
        marginBottom: 5,
        fontSize:  moderateScale(13),
        fontFamily:
            "poppinLight",
    }}
>
    Biaya Aplikasi 10%
</Text>

<Text
    style={{
        marginBottom: 5,
        fontSize:  moderateScale(13),
        fontFamily:
            "poppinLight",
    }}
>
    Biaya Lainnya
</Text>
</View>
<View
style={{
    alignItems: "flex-end",
}}
>
<Text
    style={{
        marginBottom: 5,
        fontSize:  moderateScale(13),
        fontFamily:
            "poppinLight",
    }}
>
    {price(
        data.detail
            ? (
                  data.detail[0]
                      ?.pricing ||
                  data.detail[0]
              )?.service_price
            : 0
    )}
</Text>

{data.type !== "chat" && (
    <Text
        style={{
            marginBottom: 5,
            fontSize:  moderateScale(13),
            fontFamily:
                "poppinLight",
        }}
    >
        {price(
            data.detail
                ? data.detail[0]
                      ?.pricing
                      ?.distance_price
                : 0
        )}
    </Text>
)}
<Text>aaa</Text>
<Text
    style={{
        marginBottom: 5,
        fontSize:  moderateScale(13),
        fontFamily:
            "poppinLight",
    }}
>
    {price(
        data.detail
            ? percentagePrice(
                  (
                      data
                          .detail[0]
                          ?.pricing ||
                      data
                          .detail[0]
                  )
                      ?.service_price +
                      (data
                          .detail[0]
                          ?.pricing
                          ?.distance_price ||
                          0),
                  10
              )
            : 0
    )}
</Text>

<Text
    style={{
        marginBottom: 5,
        fontSize:  moderateScale(13),
        fontFamily:
            "poppinLight",
    }}
>
    {price(data.detail ? 0 : 0)}
</Text>
</View> */
}
