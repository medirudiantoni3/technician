import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useEffect, useReducer, useState } from "react";
import { AppState, Dimensions, Text } from "react-native";
import { io } from "socket.io-client";
import { API, APIConfig, HOST_NAME, Now } from ".";
import * as Notifications from "expo-notifications";
import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from "expo-av";

const SocketContext = React.createContext(undefined);

const socket = io("http://" + HOST_NAME + "/notif", {
  withCredentials: false,
  extraHeaders: {
    "c2f0c9b8-073e-472b-9594-84a290ce5d88_04a2298b-2b74-45c0-b209-1190760c87b4":
      "*",
  },
});

const SocketProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [appFocus, setAppFocus] = useState(null);
  const [activeScreen, setActiveScreen] = useState(null);

  const [message, setMessage] = useState<any>(null);
  const [messageStatus, setMessageStatus] = useState<any>(null);
  const [messageStatusTemp, setMessageStatusTemp] = useState<any>([]);

  const [notification, setNotification] = useState<any>([]);
  const [notificationTemp, setNotificationTemp] = useState<any>([]);

  const [onlineLists, setOnlineLists] = useState<any[]>([]);

  const [sound, setSound] = useState<any>();

  const playSound = async () => {
    console.log("Loading Sound");

    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      interruptionModeIOS: InterruptionModeIOS.DuckOthers,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
      playThroughEarpieceAndroid: false,
    });

    const { sound } = await Audio.Sound.createAsync(
      require("./src/../../assets/sounds/servicehub_new.mp3")
    );
    setSound(sound);

    console.log("Playing Sound");
    await sound.playAsync();
  };

  useEffect(() => {
    return sound
      ? () => {
          console.log("Unloading Sound");
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const update = async (data) => {
    const { chat_id, from, to } = data;

    const body = {
      id: chat_id,
      body: {
        receive: await Now(),
        status: 2,
      },
    };

    await API.patch("/chat/update", JSON.stringify([body]), await APIConfig());

    const key = `chat_${to}_${from}_`;

    const index = parseInt((await AsyncStorage.getItem(key + "length")) || "0");

    if (!index) {
      const list = JSON.parse(
        (await AsyncStorage.getItem("chat_list_" + to)) || "[]"
      );
      await AsyncStorage.setItem(
        "chat_list_" + to,
        JSON.stringify(
          [...list, from].filter(
            (d: any, i: number, a: any) => a.indexOf(d) == i
          )
        )
      );
      sendOnlineRequests();
    }

    await AsyncStorage.setItem(
      key + index,
      JSON.stringify({ ...data, ...body.body })
    );

    const unread = parseInt(
      (await AsyncStorage.getItem(key + "unread")) || "0"
    );
    await AsyncStorage.setItem(key + "unread", `${unread + 1}`);

    await AsyncStorage.setItem(key + "length", `${index + 1}`);

    return body.body;
  };

  const updateLocal = async (data) => {
    const { from, to, status, receive, read } = data;

    const key = `chat_${from}_${to}_`;

    const length = parseInt(
      (await AsyncStorage.getItem(key + "length")) || "0"
    );

    const list = [];

    for (let i = 0; i < length; i++) {
      list.push(JSON.parse(await AsyncStorage.getItem(key + i)));
    }

    for (const d of list
      .map((d: any, i: number) => ({
        status: d.status,
        from: d.from,
        receive: d.receive,
        index: i,
      }))
      .filter((d: any) => d.status == status - 1 && d.from == from)) {
      const { index } = d;
      await AsyncStorage.setItem(
        key + index,
        JSON.stringify({
          ...list[index],
          receive: d.receive || receive,
          read: read || null,
          status,
        })
      );
    }

    return data;
  };

  const receiveNotification = async (data: any[]) => {
    // await Notifications.scheduleNotificationAsync({
    //   content: {
    //     sound: "default",
    //     title: data[0].title,
    //     body: data[0].text,
    //     data: { data: "goes here" },
    //   },
    //   trigger: null,
    // });

    // playSound();

    const { _id } = JSON.parse(await AsyncStorage.getItem("engineer")).engineer;
    const key = `notif_${_id}_`;
    const length = parseInt(
      (await AsyncStorage.getItem(key + "length")) || "0"
    );

    let index = length;
    for (const d of data) {
      await AsyncStorage.setItem(key + index, JSON.stringify(d));
      index += 1;
    }

    await AsyncStorage.setItem(key + "length", `${index}`);

    const unread = parseInt(
      (await AsyncStorage.getItem(key + "unread")) || "0"
    );
    await AsyncStorage.setItem(key + "unread", `${unread + data.length}`);

    setNotification((n) => {
      return [...data.reverse(), ...n];
    });

    await API.get("/notif/remove", await APIConfig());
  };

  const getAllLocalNotification = async () => {
    const { token, engineer } = JSON.parse(
      await AsyncStorage.getItem("engineer")
    );

    if (token) {
      const { _id } = engineer;
      const key = `notif_${_id}_`;

      const length = parseInt(
        (await AsyncStorage.getItem(key + "length")) || "0"
      );

      const list = [];

      for (let i = 0; i < length; i++) {
        list.push(JSON.parse(await AsyncStorage.getItem(key + i)));
      }

      setNotification([...list.reverse()]);

      getAllNewNotification();
    }
  };

  const getAllNewNotification = async () => {
    console.log("get notif");
    await API.get("/notif/get", await APIConfig());
  };

  const checkLogin = async () => {
    const { token } = JSON.parse(
      (await AsyncStorage.getItem("engineer")) || "{}"
    );
    if (token) {
      setIsLogin(true);
    }
  };

  const handleAppState = async () => {
    Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.HIGH,
      // vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
      sound: "default",
    });

    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: false,
        shouldShowList: false,
      }),
    });

    AppState.addEventListener("change", (e) => {
      if (e == "active") {
        setTimeout(() => {
          setAppFocus(e);
        }, 1000);
      } else {
        setAppFocus(e);
      }
    });
  };

  const scheduleNotif = async (data) => {
    console.log("app focus", appFocus);
    if (appFocus == "background") {
      Notifications.scheduleNotificationAsync({
        content: {
          sound: "default",
          title: data.title,
          body: data.text.replace(/[/*]/g, ""),
          color: "#FF231F7C",
          data: { data: "goes here" },
          // attachments: [
          //   {
          //     identifier: "a",
          //     // typeHint?: string;
          //     hideThumbnail: false,
          //     thumbnailClipArea: {
          //       x: 50,
          //       y: 50,
          //       width: 100,
          //       height: 100,
          //     },
          //     url: "https://th.bing.com/th/id/R.b0aaafe681efe944d12b25330dc77bb6?rik=RRkPZVyd1bz07w&riu=http%3a%2f%2fwww.howtogeek.com%2fwp-content%2fuploads%2f2015%2f08%2f00_lead_image_email_notification.png&ehk=gjht9DdmcRMtV8yL1%2fCLtdtRcjl4C3O4KEK5u1Pg6Ts%3d&risl=&pid=ImgRaw&r=0&sres=1&sresct=1",
          //     thumbnailTime: 1,
          //   },
          // ],
        },
        trigger: null,
      });
    }
  };

  // console.log('focus', appFocus);

  useEffect(() => {
    socket.on("notif", (data) => {
      // console.log("notif", data);

      playSound();
      scheduleNotif(data);

      setNotificationTemp((n) => [...n, data]);
    });

    return () => {
      // console.log("remove listener notif");
      socket.removeAllListeners("notif");
    };
  }, [appFocus]);

  useEffect(() => {
    if (isLogin) {
      //getAllLocalNotification();
    }
  }, [isLogin]);

  useEffect(() => {
    checkLogin();

    handleAppState();

    socket.on("message", (data) => {
      console.log("message");
      const body = {
        ...data,
      };

      update(body).then((data) => {
        console.log("dtt", data);
        setMessage({ ...body, ...data });
        setMessage(null);
      });
    });

    socket.on("message-status", (data: any) => {
      setMessageStatusTemp((l) => [...l, data]);
    });

    socket.on("online", ({ user, online }) => {
      console.log("online", user, online);
      // if (online)
      //   setInterval(() => {
      //     console.log("test interval");
      //   }, 1000);

      setOnlineLists((lists) => {
        const list = lists;
        const index = list.map((d: any) => d[0]).indexOf(user);

        if (index !== -1) {
          list.splice(index, 1, [user, online]);
        } else {
          list.push([user, online]);
        }

        return [...list];
      });
    });

    setTimeout(() => {
      socket.on("connect", async () => {
        const { token, engineer } = JSON.parse(
          await AsyncStorage.getItem("engineer")
        );
        const { _id } = engineer || {};

        if (token) {
          socket.emit(
            "login",
            {
              name: _id,
              room: "room-" + _id,
            },
            (err) => {
              console.log("connected to server");
              console.log("error:", err);
              if (!err) sendOnlineRequests();
            }
          );
        }
      });
    }, 3000);
  }, []);

  useEffect(() => {
    if (messageStatusTemp[0]) {
      const time = setTimeout(() => {
        const filter = messageStatusTemp.filter(
          (d, i, a) => a.map((d) => d.to).indexOf(d.to) == i
        );
        const newFilter = filter.map((d) =>
          messageStatusTemp.filter((da) => da.to == d.to)
        );
        const final = newFilter
          .map((d) =>
            d.filter((d, i, a) => a.map((d) => d.status).indexOf(d.status) == i)
          )
          .reduce((f, d) => f.concat(d), []);

        const list = final;

        for (const data of list) {
          updateLocal(data).then((data: any) => {
            setMessageStatus({ ...data });
            setMessageStatus(null);
          });
        }

        setMessageStatusTemp([]);
      }, 500);

      return () => clearTimeout(time);
    }
  }, [messageStatusTemp]);

  useEffect(() => {
    if (notificationTemp[0]) {
      const time = setTimeout(() => {
        receiveNotification(notificationTemp);
        setNotificationTemp([]);
      }, 1000);

      return () => clearTimeout(time);
    }
  }, [notificationTemp]);

  // console.log('active', activeScreen);

  return (
    <SocketContext.Provider
      value={{
        socket,
        message,
        messageStatus,
        onlineLists,
        notification,
        setNotification,
        setIsLogin,
        appFocus,
        setActiveScreen,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export { SocketContext, SocketProvider };

export const sendOnlineRequests = async () => {
  const { _id } = JSON.parse(await AsyncStorage.getItem("engineer")).engineer;
  const user_lists = JSON.parse(
    (await AsyncStorage.getItem("chat_list_" + _id)) || "[]"
  );

  socket.emit("online", user_lists, (res) => {
    console.log("online:", res);
  });
};
