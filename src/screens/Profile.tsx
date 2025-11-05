import React, { useState, useEffect, useCallback, useContext } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";

import { IMAGE_API, authCheck, baseColor } from "../utils";
import { SocketContext } from "../utils/socketContext";
import LoadingIndicator from "@component/LoadingIndicator";
import { moderateScale } from "@utils/responsive";

const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};

const Profile = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const { socket, setIsLogin } = useContext(SocketContext);
  const [engineer, setEngineer] = useState<any>({});

  const logout = async () => {
    Alert.alert("Perhatian", "Apakah benar anda ingin keluar?", [
      {
        text: "Tidak",
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: "Ya",
        onPress: async () => {
          socket.emit("logout");
          setIsLogin(false);
          setLoading(true);
          await AsyncStorage.setItem("engineer", "");
          wait(3000).then(() => {
            setLoading(false);
            navigation.push("login");
          });
        },
      },
    ]);
    // e.preventDefault();
  };
  const get = async () => {
    await AsyncStorage.getItem("engineer").then((res) => {
      // console.log("LOGGED IN TRUE", res);
      if (res) {
        const result = JSON.parse(res);
        const phone = result?.engineer?.mainPhone;
        checkAccounts(phone);
      }
    });
  };
  const checkAccounts = (phone) => {
    // console.log('PHONE', phone);
    authCheck({ phone: phone })
      .then((res) => {
        // console.log("ENGINEER", res.data);
        setEngineer(res.data.engineer);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  };
  const onRefresh = useCallback(() => {
    get();
  }, []);
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      onRefresh();
    });
  }, [navigation]);
  useEffect(() => {
    setLoading(true);
    get();
    // onRefresh();
  }, []);

  return (
    <>
      {loading ? (
        <View style={[styles.container, styles.horizontal]}>
          <LoadingIndicator />
        </View>
      ) : (
        <View style={styles.container}>
          <View // Profile Detail
            style={{
              ...styles.row,
              ...styles.sb,
              width: "100%",
              marginTop: 30,
              paddingHorizontal: 20,
            }}
          >
            <View style={{ ...styles.row }}>
              {engineer.profilePicture ? (
                <Image
                  source={{
                    uri: `${IMAGE_API}/${engineer.profilePicture}`,
                  }}
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 70,
                    borderColor: baseColor,
                    borderWidth: 3,
                  }}
                />
              ) : (
                <View // Picture
                  style={{
                    ...styles.circle,
                    ...styles.center,
                    backgroundColor: "#4dbe48",
                    marginRight: 20,
                  }}
                >
                  <Icon name="user-ninja" size={35} color="#fff"></Icon>
                </View>
              )}

              <View // Info
                style={{ marginHorizontal: 10 }}
              >
                <Text
                  style={{
                    fontFamily: "poppinBold",
                    fontSize: 13,
                  }}
                >
                  {engineer.fullName}
                </Text>
                <Text style={{ fontFamily: "poppinRegular" }}>
                  +{engineer.mainPhone}
                </Text>
                <Text
                  style={{
                    fontFamily: "poppinRegular",
                  }}
                >
                  {engineer.email}
                </Text>
              </View>
            </View>
            {/* <TouchableOpacity
							onPress={() => navigation.navigate('editProfile')}
							style={{ alignItems: 'center' }}
						>
							<Icon name="pencil-alt" size={20} />
							<Text style={{ fontSize: 9 }}>Edit Profile</Text>
						</TouchableOpacity> */}
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View // Akun
              style={{ marginTop: 30, paddingHorizontal: 20 }}
            >
              <Text
                style={{
                  marginBottom: 10,
                  fontFamily: "poppinSemiBold",
                }}
              >
                Akun
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("orders")}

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
                      alignItems: "center",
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
                        fontFamily: "poppinSemiBold",
                        marginHorizontal: 10,
                        fontSize: moderateScale(15),
                      }}
                    >
                      Riwayat Tiket
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={15} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate("reputations")}
              >
                <View
                  style={{
                    ...styles.accountList,
                  }}
                >
                  <View
                    style={{
                      ...styles.row,
                      alignItems: "center",
                    }}
                  >
                    <Icon
                      name="star"
                      size={25}
                      color="#3C3B3B"
                      style={{ width: 35 }}
                    />
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        marginHorizontal: 10,
                        fontSize: moderateScale(15),
                      }}
                    >
                      Penilaian
                    </Text>
                  </View>

                  <Icon name="chevron-right" size={15} />
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => alert("Pusat Bantuan")}
                // Pesan
              >
                <View
                  style={{
                    ...styles.accountList,
                  }}
                >
                  <View
                    style={{
                      ...styles.row,
                      alignItems: "center",
                    }}
                  >
                    <Icon
                      name="question"
                      size={25}
                      color="#3C3B3B"
                      style={{ width: 35 }}
                    />
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        marginHorizontal: 10,
                        fontSize: moderateScale(15),
                      }}
                    >
                      Pusat Bantuan
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={15} />
                </View>
              </TouchableOpacity>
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
                      alignItems: "center",
                    }}
                  >
                    <Icon
                      name="cogs"
                      size={25}
                      color="#3C3B3B"
                      style={{ width: 35 }}
                    />
                    <Text
                      style={{
                        fontFamily: "poppinSemiBold",
                        marginHorizontal: 10,
                        fontSize: moderateScale(15),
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
                      alignItems: "center",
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
                        fontFamily: "poppinSemiBold",
                        marginHorizontal: 10,
                        fontSize: moderateScale(15),
                      }}
                    >
                      Log out
                    </Text>
                  </View>

                  <Icon name="chevron-right" size={15} />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  alignItems: "center",
                  marginTop: 20,
                  marginBottom: 50,
                }}
              >
                <Text style={{ color: "#aaa" }}>
                  Service Hub v{Constants.expoConfig.version}
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    // paddingHorizontal: 20,
    // paddingTop: 30,
  },
  row: {
    flexDirection: "row",
    // justifyContent: "space-between",
    // backgroundColor: "red",
  },
  circle: {
    borderRadius: 75,
    width: 75,
    height: 75,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  sb: {
    justifyContent: "space-between",
  },
  ico: {
    width: 50,
    height: 50,
  },
  bold: {
    fontWeight: "bold",
  },
  accountList: {
    flexDirection: "row",
    paddingVertical: 20,
    borderColor: "#ddd",
    borderTopWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
});
