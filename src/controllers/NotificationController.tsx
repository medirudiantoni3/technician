import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { API } from "../utils";
import { Platform } from "react-native";

const projectId =
  Constants?.expoConfig?.extra?.eas?.projectId ??
  Constants?.easConfig?.projectId;

export const getNotifications = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get("/notif/get", config);
};
export const updateNotif = async (token, id) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get(`/notif/update/${id}`, config);
};
export const registerForPushNotificationsAsync = async (engineer) => {
  // if (await AsyncStorage.getItem("token")) {
  let token;
  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("ServiceHub", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
      sound: "servicehub_new.mp3",
    });
  }
  // if (Device.isDevice) {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  // console.log("STATUS", existingStatus);
  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== "granted") {
    alert("Failed to get push token for push notification!");
    return;
  }
  try {
    if (!projectId) {
      throw new Error("Project ID not found");
    }
    token = (
      await Notifications.getExpoPushTokenAsync({
        projectId,
      })
    ).data;
  } catch (e) {
    console.log("ERROR token: ", e);
  }

  // } else {
  //   alert("Must use physical device for Push Notifications");
  // }

  await API.post(
    "/notification/token",
    {
      appName: "Engineer",
      id: engineer?._id,
      token,
    },

    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  )
    // .then((res) => console.log("res", res.data))
    .catch((err) => console.log("err1", err));
  return token;
  // }
  // return null;
};
