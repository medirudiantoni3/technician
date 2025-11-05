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
import { useSelector, useDispatch } from "react-redux";
import Icon from "react-native-vector-icons/FontAwesome5";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ApplicationState } from "../redux";
import {
  API,
  authCheck,
  baseColor,
  envi,
  getSettings,
  grey,
  waColor,
} from "../utils";
import otps from "../assets/images/phoneOTP.png";
import { useFonts } from "expo-font";
import {
  createOtp,
  sendSms,
  sendWhatsapp,
  verifyOtp,
} from "src/controllers/OtpController";
import { registerForPushNotificationsAsync } from "@controllers/NotificationController";
import { moderateScale } from "@utils/responsive";

const OTPVerification = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    poppinBold: require("../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../assets/poppins/Poppins-Light.ttf"),
  });

  const [disableSubmit, setDisableSubmit] = useState(false);
  const [isSended, setIsSended] = useState(false);
  const [warn, setWarn] = useState(false);
  const [warning, setWarning] = useState(false);
  const [disable, setDisable] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [timerCount, setTimer] = useState(0);
  const [val, setVal] = useState("");
  const [isNotValid, setIsNotValid] = useState<boolean>(false);
  const [random, setRandom] = useState<number>();
  const [setting, setSetting] = useState<any>({});

  const phone = parseInt(
    phoneNumber[0] == "0" ? phoneNumber.replace("0", "62") : phoneNumber
  );
  const checkAccounts = (type) => {
    // authCheck({ phone: countryCode + phoneNumber })
    authCheck({
      phone: phoneNumber[0] == "0" && phoneNumber.replace("0", "62"),
    })
      .then((res) => {
        if (res.data.name == "AccounIsFound") {
          setTimer(60);
          // console.log("data::", res.data);
          if (res.data.engineer.status == "active") {
            setIsSended(true);
            generate(type);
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
      phone: phone,
    });

    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };

    API.post("/engineer/login", body, config)
      .then(async (res) => {
        const token = res.data.token;
        await AsyncStorage.setItem("engineer", JSON.stringify(res.data));
        registerForPushNotificationsAsync(res.data);
        navigation.push("home");
      })
      .catch((err) => {
        console.log("err", err);
      });
  };

  //still konflik otp
  const generate = async (type) => {
    await createOtp(phone, type).then((res) => {
      if (res.data.status == "success") {
        // Send OTP
        console.log("OTP VERIF", res.data);
        setIsSended(true);
        sendOtpVer(res.data.result.otp, type);
        setRandom(res.data.result.otp);
      }
    });
  };
  const handleVerify = async () => {
    await verifyOtp(phone, val).then((res) => {
      if (res.data.status == "success") {
        console.log("SUCCESS");
        handleLogin();
      } else {
        setIsNotValid(true);
        return;
      }
    });
  };
  useEffect(() => {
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
  const sendOtpVer = (otpNum, type) => {
    setIsNotValid(false);
    const phone =
      phoneNumber[0] == "0" ? phoneNumber.replace("0", "62") : phoneNumber;
    const data = { phone: phone, otp: otpNum };
    if (envi == "production") {
      if (type == "SMS" && setting?.enable_sms) {
        console.log(type);
        sendSms(data).then((res) => {
          console.log("SMS sent Successfuly");
        });
      } else if (type == "Whatsapp" && setting?.enable_whatsapp) {
        console.log(type);
        sendWhatsapp(data).then((res) => {
          console.log("Whatsapp sent Successfuly");
        });
      }
    } else {
      Alert.alert("", `OTP kamu ${otpNum}`, [
        {
          text: "ok",
          onPress: () => null,
          style: "cancel",
        },
      ]);
    }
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
                  marginLeft: 15,
                  // resizeMode: 'contain',
                }}
              />

              <Text
                style={{
                  fontSize: moderateScale(20),
                  fontFamily: "poppinBold",
                  marginLeft: 80,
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
                  marginLeft: 80,
                  color: "#000",
                }}
              >
                Masukkan nomor handphone kamu untuk masuk
              </Text>

              <View style={{ width: "100%", marginTop: 20 }}>
                <View
                  style={{
                    flexDirection: "column",
                    marginBottom: 50,
                  }}
                >
                  {/* <View style={{ flex: 1 }}></View> */}
                  <View style={{ flex: 1 }}>
                    <TextInput
                      style={{
                        width: "100%",
                        height: 55,
                        borderWidth: 2,
                        borderColor: "#bbb",
                        borderRadius: 5,
                        fontSize: moderateScale(20),
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        fontFamily: "poppinRegular",
                        color: "black",
                      }}
                      placeholder="08123456789"
                      keyboardType="numeric"
                      value={phoneNumber}
                      onChangeText={(phoneNumber) => {
                        setPhoneNumber(phoneNumber);
                        setWarn(false);
                        setWarning(false);
                        setDisable(false);
                      }}
                    />
                  </View>
                </View>
                {setting?.enable_phone && (
                  <TouchableOpacity
                    disabled={phoneNumber.length < 8 || disable}
                    // onPress={() => setIsSended(true)}

                    onPress={() => {
                      if (phoneNumber.length > 9 || phoneNumber.length < 13) {
                        setTimer(10);
                        checkAccounts("SMS");
                      } else {
                        setWarn(true);
                      }
                    }}
                    style={{
                      marginTop: 15,
                      backgroundColor:
                        disableSubmit || setting?.enable_sms == false
                          ? grey
                          : baseColor,
                      justifyContent: "center",
                      alignItems: "center",
                      height: 60,
                      borderRadius: 10,
                    }}
                  >
                    <Text
                      style={{
                        color: "white",
                        fontSize: moderateScale(16),
                        fontFamily: "poppinSemiBold",
                      }}
                    >
                      <Icon
                        size={20}
                        name={"envelope"}
                        style={{ color: "white" }}
                      />{" "}
                      Kirim ke SMS
                    </Text>
                  </TouchableOpacity>
                )}
                {setting?.enable_whatsapp && (
                  <TouchableOpacity
                    disabled={phoneNumber.length < 8 || disable}
                    // onPress={() => setIsSended(true)}

                    onPress={() => {
                      if (phoneNumber.length > 8 || phoneNumber.length < 13) {
                        setTimer(10);
                        checkAccounts("Whatsapp");
                      } else {
                        setWarn(true);
                      }
                    }}
                    style={{
                      marginTop: 10,
                      backgroundColor: disableSubmit ? grey : waColor,
                      justifyContent: "center",
                      alignItems: "center",
                      height: 60,
                      borderRadius: 10,
                    }}
                  >
                    <Text
                      style={{
                        color: "white",
                        fontSize: moderateScale(16),
                        fontFamily: "poppinSemiBold",
                      }}
                    >
                      <Icon
                        size={20}
                        name={"whatsapp"}
                        style={{ color: "white" }}
                      />{" "}
                      Kirim ke Whatsapp
                    </Text>
                  </TouchableOpacity>
                )}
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
                      Nomor Tidak Valid!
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
                      Kamu tidak bisa login dengan nomor ini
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
                    {phoneNumber}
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
                      borderBottomColor: baseColor,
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
                          color: baseColor,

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
							disabled={phoneNumber.length == 0}
							// onPress={() => setIsSended(true)}

							onPress={() => {
								if (phoneNumber.length > 10 && phoneNumber.length <= 13) {
									// sendOtpVer();
									setIsSended(true);

									console.log('OTP', random);
									// Actions.registerOtp({ country, phoneNumber, random });
								} else {
									setWarn(true);
								}
							}}
							style={{
								marginTop: 10,
								backgroundColor: baseColor,
								justifyContent: 'center',
								alignItems: 'center',
								height: 60,
								borderRadius: 10,
							}}
						>
							<Text
								style={{
									color: 'white',
									fontSize: moderateScale(16),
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
export default OTPVerification;
