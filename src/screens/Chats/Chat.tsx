import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  Dimensions,
} from "react-native";

import { SocketContext } from "../../utils/socketContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Now, API, IMAGE_API, APIConfig } from "../../utils";

import { useIsFocused } from "@react-navigation/native";

// import star from "../assets/star.png";

const Chat = ({ navigation }) => {
  const { socket, message, messageStatus, onlineLists } =
    useContext(SocketContext);
  const [lists, setLists] = useState<any>([]);
  const [engineer, setTechnician] = useState(null);
  const [date, setDate] = useState(null);
  // const [me, setMe] = useState(null);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      console.log("chat focus");
      loadLists();
    }
  }, [isFocused]);

  const loadLists = async () => {
    const { _id } = JSON.parse(await AsyncStorage.getItem("engineer")).engineer;

    setDate(await Now());
    setTechnician({
      _id,
    });

    const user_lists = JSON.parse(
      (await AsyncStorage.getItem("chat_list_" + _id)) || "[]"
    );

    // chat.emit("online", user_lists, (res) => {
    //   console.log("online:", res);
    // });

    const list = [];

    for (const d of user_lists) {
      const key = `chat_${_id}_${d}_`;
      const length = parseInt(
        (await AsyncStorage.getItem(key + "length")) || "0"
      );

      const unread = parseInt(
        (await AsyncStorage.getItem(key + "unread")) || "0"
      );

      list.push({
        ...JSON.parse(await AsyncStorage.getItem(key + (length - 1) || "{}")),
        user: d,
        unread,
      });
    }

    // console.log("list", list);

    setLists([
      ...list.sort((a: any, b: any) =>
        Date.parse(a.sent) > Date.parse(b.sent) ? -1 : 1
      ),
    ]);
  };

  // console.log("lists", lists);

  const updateLists = async (data) => {
    // console.log("update new message end", list);

    const key = `chat_${engineer?._id}_${data.from}_`;
    const unread = parseInt(
      (await AsyncStorage.getItem(key + "unread")) || "0"
    );

    setLists((lists) => {
      const list = lists;
      const index = list.map((d) => d.user).indexOf(data.from);

      // console.log("update new message");
      if (index !== -1) {
        list.splice(index, 1, {
          ...data,
          user: data.from,
          unread,
        });
      } else {
        list.unshift({ ...data, user: data.from, unread });
      }
      return [...list];
    });
  };

  const updateStatus = async (data) => {
    const { from, status, receive, read } = data;

    setLists((lists) => {
      const list = lists;
      const index = list.map((d) => d.from).indexOf(from);

      if (index !== -1) {
        list.splice(index, 1, {
          ...list[index],
          status,
          receive: list[index].receive || receive || null,
          read: list[index].read || read || null,
        });
      }
      return [...list];
    });
  };

  // useEffect(() => {

  // }, []);

  useEffect(() => {
    if (message) {
      updateLists(message);
    }
  }, [message]);

  useEffect(() => {
    if (messageStatus) {
      updateStatus(messageStatus);
    }
  }, [messageStatus]);

  // console.log("lists", lists);

  return (
    <>
      <View style={styles.container}>
        {/* <View
          style={{
            backgroundColor: "#01c15c",
            height: 50,
            paddingHorizontal: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View // Back Arrow
              style={{
                height: 25,
                width: 25,
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "white",
                  bottom: 2,
                  width: 15,
                  height: 3,
                  borderRadius: 3,
                  transform: [{ rotate: "-45deg" }],
                }}
              />
              <View
                style={{
                  backgroundColor: "white",
                  left: 5,
                  width: 20,
                  height: 3,
                  borderRadius: 3,
                }}
              />
              <View
                style={{
                  backgroundColor: "white",
                  top: 2,
                  width: 15,
                  height: 3,
                  borderRadius: 3,
                  transform: [{ rotate: "45deg" }],
                }}
              />
            </View>
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 16,
              color: "white",
              // fontFamily: fontBold,
            }}
          >
            Chat
          </Text>
          <Text></Text>
        </View> */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <View // Content Container
          >
            <FlatList
              data={lists}
              renderItem={({ item, index }) => (
                <List
                  navigate={navigation.push}
                  date={date}
                  me={engineer?._id}
                  item={{ ...item }}
                  index={index}
                  online={(() => {
                    const i = onlineLists.map((d) => d[0]).indexOf(item.user);
                    if (i !== -1) {
                      return onlineLists[i][1];
                    } else {
                      return false;
                    }
                  })()}
                  status={
                    messageStatus?.to == item.user
                      ? messageStatus?.status
                      : item.status
                  }
                />
              )}
            />
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default Chat;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
  },
  row: {
    flexDirection: "row",
  },
  bold: {
    fontWeight: "bold",
  },
  sb: {
    justifyContent: "space-between",
  },

  textS: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#888",
  },
});

const List = ({ item, index, status, online, date, me, navigate }) => {
  // const [online, setOnline] = useState(false);

  const [userDetail, setUserDetail] = useState(null);

  useEffect(() => {
    (async () => {
      const user = (
        await API.get("/chat/get-user/" + item.user, await APIConfig())
      ).data?.user;
      console.log("users", user);
      setUserDetail(user);
    })();
  }, [item]);

  // console.log("from", item.from, me);

  const statuses = (s) => (s ? true : false);

  // console.log("online in list", online);
  // console.log("message", item.message);

  // useEffect(() => {
  //   console.log("change message", message);
  // }, [message]);

  return (
    <View // Item
      onTouchEnd={() => {
        navigate("detailChat", {
          new_total: item.unread,
          to: item.user,
          p_image: userDetail?.image,
          fullName: userDetail?.name,
          userPhone: userDetail?.phone,
        });
      }}
      style={{
        ...styles.row,
        paddingVertical: 10,
        paddingHorizontal: 10,
        backgroundColor: "white",
        marginVertical: 2,
        // borderBottomWidth: i == lists.length - 1 ? 0 : 1,
        // borderColor: "#888",
        flexDirection: "row",
      }}
    >
      <View // Image, Details
        style={{ ...styles.row, flex: 1 }}
      >
        <View // Image
          style={{
            marginRight: 20,
            backgroundColor: "#888",
            width: 40,
            height: 40,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View // Circle
            style={{
              justifyContent: "center",
              alignItems: "center",
              width: 12,
              height: 12,
              borderRadius: 8,
              backgroundColor: online ? "#038800" : "#888",
              borderWidth: 1,
              borderColor: "#eee",
              position: "absolute",
              zIndex: 1,
              top: 0,
              left: 0,
            }}
          />
          <Image
            source={{
              uri: IMAGE_API + "/" + userDetail?.image,
            }}
            style={{ width: 40, height: 40, borderRadius: 20 }}
          />
        </View>
        <View // Details
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                // fontFamily: fontBold,
                color: "#000",
              }}
            >
              {userDetail?.name || ""}{" "}
            </Text>
            {statuses(online) && (
              <>
                <Text
                  style={{
                    // fontFamily: fontBold,
                    fontSize: 12,
                    color: "#555",
                  }}
                >
                  •
                </Text>
                <Text
                  style={{
                    color: "#038800",
                    // fontFamily: fontLight,
                    fontSize: 12,
                  }}
                >
                  {" "}
                  {"online"}
                </Text>
              </>
            )}
          </View>
          <Text
            style={{
              // fontFamily: fontLight,
              fontSize: 12,
              color: "#888",
              width: Dimensions.get("window").width - 120,
            }}
          >
            {item.message?.length > 90
              ? item.message.slice(0, 90) + "..."
              : item.message}
          </Text>
        </View>
      </View>
      <View // Date, Message Count
        style={{ ...styles.sb }}
      >
        <Text style={{ fontSize: 10, ...styles.bold }}>
          {dateCompare(date || "", item.sent, "[datetime] yang lalu")}
        </Text>
        {item.from == me ? (
          <View style={{ alignSelf: "flex-end" }}>
            <Image source={tick(status)} style={{ width: 15, height: 15 }} />
          </View>
        ) : (
          <>
            {item.unread != 0 && (
              <View // Count
                style={{
                  backgroundColor: "green",
                  alignItems: "center",
                  justifyContent: "center",
                  alignSelf: "flex-end",
                  width: 20,
                  height: 20,
                  borderRadius: 5,
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontSize: 12,
                    ...styles.bold,
                  }}
                >
                  {item.unread}
                </Text>
              </View>
            )}
          </>
        )}
      </View>
    </View>
  );
};

export const dateCompare = (now: string, before: string, format: string) => {
  const ms = 1;
  const s = ms * 1000;
  const m = s * 60;
  const h = m * 60;
  const D = h * 24;

  const compare = Date.parse(now) - Date.parse(before);

  const hour = ~~(compare / (1000 * 60 * 60));
  const minute = ~~((compare / (1000 * 60)) % 60);
  const seconds = ~~(((compare / 1000) % 60) % 60);

  // console.log(hour, minute, seconds);

  const text = ({ hour = 0, minute = 0, seconds = 0 }) =>
    format.replace(
      "[datetime]",
      `${(hour && `${hour} jam `) || " "}${
        (minute && `${minute} menit`) || ""
      }${(seconds && ` ${seconds} detik`) || ""}`
    );

  if (compare > D * 2) {
    return "17 Des 2021";
  } else if (compare > D) {
    return "Kemarin";
  } else if (compare > h) {
    return text({ hour, minute });
  } else if (compare > m) {
    return text({ minute });
  } else if (compare > s) {
    return text({ seconds });
  } else return null;
};

import PENDING from "../../assets/in_progress_64px.png";
import ONE_TICK from "../../assets/Done_48px_grey_one.png";
import DOUBLE_TICK from "../../assets/Done_48px_grey.png";
import DOUBLE_TICK_READ from "../../assets/Done_48px.png";

export const tick = (t) => {
  switch (t) {
    case -1:
      return PENDING;
    case 1:
      return ONE_TICK;
    case 2:
      return DOUBLE_TICK;
    case 3:
      return DOUBLE_TICK_READ;
    default:
      return null;
  }
};
