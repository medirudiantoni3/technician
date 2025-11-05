import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  BackHandler,
  Linking,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import people from "../assets/images/helloPeople.png";
import engineer from "../assets/images/engineer.png";
import { useFonts } from "expo-font";
import Constants from "expo-constants";
import { authCheck, baseColor, getSettings } from "../utils";
import LoadingIndicator from "@component/LoadingIndicator";
import { moderateScale } from "@utils/responsive";
const Login = ({ navigation }) => {
  const [isSended, setIsSended] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [setting, setSetting] = useState<any>({});
  const [user, setUser] = useState<any>("");

  const [fontsLoaded] = useFonts({
    poppinBold: require("../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../assets/poppins/Poppins-Light.ttf"),
  });
  const get = async () => {
    await AsyncStorage.getItem("engineer").then((res) => {
      if (res) {
        const t = JSON.parse(res);
        const phone = t?.engineer?.mainPhone;

        checkAccounts(phone);
      } else {
        setIsLogin(false);
      }
    });
  };
  const checkAccounts = async (phone: any) => {
    console.log("Check Account", phone);
    await authCheck({ phone: phone })
      .then(async (res) => {
        setIsLogin(true);
        setUser(res.data?.engineer);
        setLoading(false);
        navigation.navigate("home");
      })
      .catch((error) => {
        setLoading(false);
      });
  };

  const backAction = () => {
    BackHandler.exitApp();
    return true;
  };
  useEffect(() => {
    get();
    getSettings().then((res) => {
      setSetting(res);
    });
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (isLogin && user) {
        console.log("USER on Login", user?.engineer?.status);
        handleRedirect(user, (e, d = {}) => {
          navigation.navigate(e, d);
        });

        return;
      } else {
        setLoading(false);
        // navigation.navigate('login');
      }
    }, 2000);
  }, [isLogin, user]);
  return (
    <View
      style={{
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "white",
        padding: 20,
      }}
    >
      {/* !loading */}
      {fontsLoaded ? (
        <>
          <StatusBar animated={true} />
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
            }}
          >
            <Image
              source={engineer}
              style={{
                position: "absolute",
                width: "100%",
                resizeMode: "contain",
              }}
            />
          </View>
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
            }}
          >
            <View
              style={{
                zIndex: 1,
                width: "100%",
                height: "100%",
                padding: 0,
              }}
            >
              <Text
                style={{
                  fontSize: moderateScale(18),
                  fontFamily: "poppinBold",
                  // color: "#000",
                  marginTop: 0,
                }}
              >
                Hi Teknisi! Siap perbaiki semua perangkat konsumen?
              </Text>
              <Text
                style={{
                  fontSize: moderateScale(14),
                  fontFamily: "poppinRegular",
                  color: "gray",
                  marginVertical: 5,
                }}
              >
                Yuk login sekarang
              </Text>
              <View>
                {loading ? (
                  <LoadingIndicator />
                ) : (
                  <>
                    {setting?.enable_phone && (
                      <TouchableOpacity
                        style={{
                          marginTop: 10,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 2,
                          },
                          shadowOpacity: 1,
                          shadowRadius: 1,

                          elevation: 3,
                          width: "100%",
                          backgroundColor: baseColor,
                          height: 50,
                          borderRadius: 5,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                        onPress={() => navigation.navigate("otpVer")}
                      >
                        <Text
                          style={{
                            color: "white",
                            fontSize: moderateScale(15),
                            fontFamily: "poppinBold",
                          }}
                        >
                          Login dengan nomor HP
                        </Text>
                      </TouchableOpacity>
                    )}
                    {setting?.enable_email && (
                      <TouchableOpacity
                        style={{
                          marginTop: 10,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 2,
                          },
                          shadowOpacity: 1,
                          shadowRadius: 1,

                          elevation: 3,
                          width: "100%",
                          backgroundColor: baseColor,
                          height: 50,
                          borderRadius: 5,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                        onPress={() => navigation.navigate("otpEmailVer")}
                      >
                        <Text
                          style={{
                            color: "white",
                            fontSize: moderateScale(15),
                            fontFamily: "poppinBold",
                          }}
                        >
                          Login dengan email
                        </Text>
                      </TouchableOpacity>
                    )}
                  </>
                )}
              </View>

              <Text
                style={{
                  color: "gray",
                  marginTop: 20,
                  fontFamily: "poppinRegular",
                  fontSize: moderateScale(12),
                  fontStyle: "italic",
                }}
              >
                * Service Hub Technician App is part of the Service Hub System.
                Only authorized users can log in to the app
              </Text>
              <View
                style={{
                  marginTop: 5,
                  alignItems: "center",
                }}
              >
                <TouchableOpacity
                  onPress={() =>
                    Linking.openURL(
                      "market://details?id=id.servicehub.engineer"
                    )
                  }
                >
                  <Text
                    style={{
                      color: "#aaa",
                      textDecorationLine: "underline",
                      marginTop: 20,
                    }}
                  >
                    App Version {Constants.expoConfig.version}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </>
      ) : (
        <View>
          <ActivityIndicator />
        </View>
      )}
    </View>
  );
};

export default Login;

export const handleRedirect = (user, navigate) => {
  if (user?.engineer?.status === "active") {
    navigate("home");
  } else if (user?.engineer?.status === "pending") {
    navigate("login");
  }
};
