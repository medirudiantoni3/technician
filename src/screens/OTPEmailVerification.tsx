import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { API, baseColor, envi, getSettings, mailCheck } from "../utils";
import otps from "../assets/images/emailOTP.png";
import { useFonts } from "expo-font";
import { createOtp, sendEmail, verifyOtp } from "src/controllers/OtpController";
import { registerForPushNotificationsAsync } from "@controllers/NotificationController";
import { moderateScale } from "@utils/responsive";

const OTPEmailVerification = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    poppinBold: require("../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../assets/poppins/Poppins-Light.ttf"),
  });

  const txtLime = baseColor;
  const [isSended, setIsSended] = useState(false);
  const [warn, setWarn] = useState(false);
  const [warning, setWarning] = useState(false);
  const [disable, setDisable] = useState(false);
  const [emailAddress, setEmailAddress] = useState(""); //require for otp
  // const [country, setCountry] = useState("+62");
  const [timerCount, setTimer] = useState(0);
  const [val, setVal] = useState("");
  const [isNotValid, setIsNotValid] = useState<boolean>(false);
  const [random, setRandom] = useState<number>();
  const [auth, setAuth] = useState<any>({});
  const [setting, setSetting] = useState<any>({});

  const checkAccounts = () => {
    console.log("Check Account");
    console.log("EMAIL ADDR", emailAddress);
    mailCheck({
      email: emailAddress,
    })
      .then((res) => {
        if (res.data.name == "AccounIsFound") {
          setTimer(60);
          // checkAccounts();
          console.log("data::", res.data);
          if (res.data.engineer.status == "active") {
            setAuth(res.data);
            setIsSended(true);
            generate("email");
          } else {
            setWarning(true);
            setDisable(true);
          }
        } else {
          setWarning(true);
          setDisable(true);
        }
        // console.log('AUTH CHECK', res.data);
      })
      .catch((error) => console.log("ERROR", error));
  };
  const handleLogin = () => {
    const body = JSON.stringify({
      email: emailAddress,
    });

    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };

    API.post("/engineer/login", body, config)
      .then(async (res) => {
        // await AsyncStorage.setItem("token", token);
        await AsyncStorage.setItem("engineer", JSON.stringify(res.data));
        registerForPushNotificationsAsync(res.data);
        console.log("LOGIN SUKSES");
        navigation.push("home");
      })
      .catch((err) => {
        console.log("err", err);
      });
  };
  //still konflik otp
  const generate = async (type) => {
    await createOtp(emailAddress, type).then((res) => {
      if (res.data.status == "success") {
        // Send OTP
        setIsSended(true);
        sendOtpVer(res.data.result.otp);
        setRandom(res.data.result.otp);
      }
    });
  };
  const storeData = async () => {
    const engineer = JSON.stringify(auth);
    console.log("LOGIN DATA", auth);
    await AsyncStorage.setItem("engineer", engineer);
  };
  const handleVerify = async () => {
    await verifyOtp(emailAddress, val).then((res) => {
      if (res.data.status == "success") {
        handleLogin();
        console.log("AUTH", auth);
        // if (auth.engineer.status == "active") {
        //   // navigation.navigate("home");
        //   setVal("");
        // } else {
        //   setIsNotValid(true);
        //   return;
        // }
      } else {
        setIsNotValid(true);
        return;
      }
    });
  };
  useEffect(() => {
    // get();
    if (val.length > 3) {
      handleVerify();
    }
    if (timerCount != 0) {
      let interval = setInterval(() => {
        setTimer((lastTimerCount) => {
          lastTimerCount <= 1 && clearInterval(interval);
          // console.log(lastTimerCount);
          return lastTimerCount - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [val]);
  useEffect(() => {
    getSettings().then((res) => {
      setSetting(res);
    });
  }, []);
  const sendOtpVer = (otpNum) => {
    setIsNotValid(false);

    const data = {
      email: emailAddress,
      otp: otpNum,
    };
    if (envi == "production" && setting?.enable_email) {
      sendEmail(data).then((res) => {
        console.log("Success");
      });
    } else {
      Alert.alert("", `OTP kamu ${otpNum}`, [
        {
          text: "ok",
          onPress: () => null,
          style: "cancel",
        },
      ]);
    }

    // Actions.registerOtp({ country, emailAddress, random });
  };

  return (
    <>
      {fontsLoaded && (
        <View style={styles.container}>
          <StatusBar
            animated={true}
            // transcluent={true}
            barStyle="dark-content"
            backgroundColor={"transparent"}
          />
          {!isSended ? (
            <View
              style={{
                flex: 3,

                padding: 20,
              }}
            >
              <Image
                source={otps}
                style={{
                  position: "absolute",
                  width: 80,
                  height: 80,
                  marginTop: 25,
                  marginLeft: 20,
                  // resizeMode: 'contain',
                }}
              />

              <Text
                style={{
                  fontSize: moderateScale(20),
                  fontFamily: "poppinBold",
                  marginLeft: 90,
                  color: "#000",
                  textAlign: "left",
                  marginTop: 5,
                }}
              >
                LOGIN
              </Text>
              <Text
                style={{
                  fontSize: moderateScale(16),
                  fontFamily: "poppinSemiBold",
                  marginTop: 0,
                  marginLeft: 90,
                  color: "#000",
                }}
              >
                Masukkan alamat email kamu untuk masuk
              </Text>

              <View style={{ width: "100%", marginTop: 20 }}>
                <View
                  style={{
                    flexDirection: "column",
                    marginBottom: 50,
                  }}
                >
                  <View style={{ flex: 1 }}></View>
                  <View style={{ flex: 1 }}>
                    <TextInput
                      style={{
                        width: "100%",
                        height: 50,

                        borderWidth: 2,
                        borderColor: "#bbb",
                        borderRadius: 5,
                        fontSize: moderateScale(20),
                        paddingHorizontal: 10,
                        fontFamily: "poppinRegular",
                        color: "black",
                      }}
                      placeholder="user@email.com"
                      value={emailAddress}
                      onChangeText={(emailAddress) => {
                        setEmailAddress(emailAddress);
                        setWarn(false);
                        setWarning(false);
                        setDisable(false);
                      }}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  disabled={!emailAddress.includes("@") || disable}
                  // onPress={() => setIsSended(true)}

                  onPress={() => {
                    if (emailAddress.includes("@")) {
                      // setTimer(60);
                      checkAccounts();
                      // setIsSended(true);

                      // Actions.registerOtp({ country, emailAddress, random });
                    } else {
                      setWarn(true);
                    }
                  }}
                  style={{
                    marginTop: 15,
                    backgroundColor: txtLime,
                    justifyContent: "center",
                    alignItems: "center",
                    height: 60,
                    borderRadius: 10,
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: moderateScale(18),
                      fontFamily: "poppinSemiBold",
                    }}
                  >
                    Kirim Kode OTP
                  </Text>
                </TouchableOpacity>
                {warn && (
                  <View>
                    <Text
                      style={{
                        marginTop: 5,
                        color: "red",
                        fontSize: moderateScale(9),
                        textAlign: "center",
                        alignItems: "center",
                      }}
                    >
                      Email Tidak Valid!
                    </Text>
                  </View>
                )}
                {warning && (
                  <View>
                    <Text
                      style={{
                        marginTop: 5,
                        color: "red",
                        // fontSize: moderateScale(9),
                        textAlign: "center",
                        alignItems: "center",
                      }}
                    >
                      Kamu tidak bisa login dengan alamat email ini
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ) : (
            <View>
              <View style={{ padding: 15 }}>
                <Text
                  style={{
                    fontSize: moderateScale(20),
                    fontWeight: "bold",
                    marginTop: 80,
                    color: "#000",
                  }}
                >
                  OTP Verification
                </Text>
                <Text style={{ fontSize: moderateScale(16), marginTop: 10 }}>
                  Enter OTP from{" "}
                  <Text
                    style={{
                      fontWeight: "bold",
                      color: "black",
                    }}
                  >
                    {emailAddress}
                  </Text>
                </Text>

                <View // Input Number Field
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",

                    marginTop: 20,
                  }}
                >
                  <TextInput
                    maxLength={4}
                    style={{
                      color: "black",
                      borderBottomWidth: 1,
                      borderBottomColor: txtLime,
                      borderStyle: "dashed",
                      letterSpacing: 20,
                      textAlign: "center",
                      alignItems: "center",
                      fontSize: moderateScale(30),
                      width: "70%",
                    }}
                    keyboardType="numeric"
                    value={val}
                    onChangeText={(val) => {
                      setVal(val);
                      setIsNotValid(false);
                    }}
                    autoFocus
                  />
                </View>

                {isNotValid && (
                  <View>
                    <Text
                      style={{
                        marginTop: 5,
                        color: "red",
                        fontSize: moderateScale(9),
                        textAlign: "center",
                        alignItems: "center",
                      }}
                    >
                      OTP Not Valid!
                    </Text>
                  </View>
                )}
                <View // Text
                  style={{
                    flexDirection: "column",
                    marginTop: 20,
                    alignItems: "center",
                    // textAlign: 'center',
                  }}
                >
                  {timerCount === 0 ? (
                    <Text>
                      Didn't received the code?{" "}
                      <Text
                        onPress={(e) => {
                          setIsSended(true);
                          setTimer(120);
                          console.log("OTP", random);
                        }}
                        style={{
                          color: txtLime,

                          textAlign: "center",
                          alignItems: "center",
                        }}
                      >
                        Resend OTP
                      </Text>
                    </Text>
                  ) : (
                    <Text style={{ fontSize: 11 }}>
                      Resend OTP in{" "}
                      {timerCount / 60 < 10
                        ? `0${(timerCount / 60).toString().substring(0, 1)}`
                        : timerCount / 60}
                      :{" "}
                      {timerCount % 60 < 10
                        ? "0" + (timerCount % 60)
                        : timerCount % 60}
                    </Text>
                  )}
                </View>
                {/* <TouchableOpacity
							disabled={emailAddress.length == 0}
							// onPress={() => setIsSended(true)}

							onPress={() => {
								if (emailAddress.length > 10 && emailAddress.length <= 13) {
									// sendOtpVer();
									setIsSended(true);

									console.log('OTP', random);
									// Actions.registerOtp({ country, emailAddress, random });
								} else {
									setWarn(true);
								}
							}}
							style={{
								marginTop: 10,
								backgroundColor: txtLime,
								justifyContent: 'center',
								alignItems: 'center',
								height: 60,
								borderRadius: 10,
							}}
						>
							<Text
								style={{
									color: 'white',
									fontSize: moderateScale(18),
								}}
							>
								Send
							</Text>
						</TouchableOpacity> */}
              </View>
            </View>
          )}
        </View>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    color: "#000",
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
});
export default OTPEmailVerification;
