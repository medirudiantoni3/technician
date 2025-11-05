import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  Dimensions,
  RefreshControl,
  ImageBackground,
  Alert,
} from "react-native";
import {
  FlatList,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native-gesture-handler";
import userImg from "../../assets/images/engineer.png";
// import { io } from "socket.io-client";
import { SocketContext } from "../../utils/socketContext";
import { Socket } from "socket.io-client";
// import { fontBold, fontLight } from "../../../context/fontContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
// import { API, APIConfig, imageURL, Now } from "../../../utils/API";
import { dateFormat } from "../../utils/lib";
import productPhoto from "../../assets/images/MFP-E72525dn.jpg";
import { API, APIConfig, baseColor, IMAGE_API, Now } from "../../utils";
import { tick } from "./Chat";
import Timer from "../../utils/View/Timer";

// import { dateFormat } from "../../../utils/Libraries";

const me = "619ddfbd6467ca18f5982771";
const to = "613afb4f71e66b0a70ab16a3";

const ChatDetailWithUser = ({ route, navigation }) => {
  // const { new_total = 0, to, p_image, fullName, userPhone } = route.params;
  const new_total = 0;
  const fullName = "Customer Service 1";
  const p_image = userImg;
  const userPhone = "08123452312";

  const { socket, message, messageStatus, onlineLists } =
    useContext(SocketContext);
  const scroll = useRef<any>(null);

  const [lastScroll, setLastScroll] = useState(null);

  const [online, setOnline] = useState(true);
  const [loadLists, setLoadLists] = useState(false);
  const [sendLoading, setSendLoading] = useState(false);

  const [engineer, setTechnician] = useState(null);

  const [selected, setSelected] = useState(null);
  const [totalMessage, setTotalMessage] = useState(0);
  const [typing, setTyping] = useState(false);
  const [newMessageIndex, setNewMessageIndex] = useState(null);
  const [inputMessage, setInputMessage] = useState<string>("");
  // const [incomeMessage, setIncomeMessage] = useState<any>(null);
  const [lists, setLists] = useState<any>([]);
  const [sessionAvailable, setSessionAvailable] = useState(true);
  const [duration, setDuration] = useState(null);
  const [durationType, setDurationType] = useState(null);
  // const updateStatus = async (data) => {
  // 	const { chat_id, from, to } = data;

  // 	const body = {
  // 		id: chat_id,
  // 		body: {
  // 			read: await Now(),
  // 			status: 3,
  // 		},
  // 	};

  // 	await API.patch('/chat/update', JSON.stringify([body]), await APIConfig());

  // 	const key = `chat_${to}_${from}_`;

  // 	const index =
  // 		parseInt((await AsyncStorage.getItem(key + 'length')) || '1') - 1;

  // 	await AsyncStorage.setItem(
  // 		key + index,
  // 		JSON.stringify({ ...data, ...body.body })
  // 	);

  // 	await AsyncStorage.setItem(key + 'unread', '0');

  // 	return body.body;
  // };

  // const checkSession = async () => {
  // 	let session = (
  // 		await API.get(
  // 			`/session/get-one?type=chat&account_id=${to}`,
  // 			await APIConfig()
  // 		)
  // 	).data?.session;

  // 	let duration;
  // 	let duration_type;

  // 	if (session) {
  // 		const time = ~~(
  // 			(Date.parse(session.end) - Date.parse(session.now)) /
  // 			1000
  // 		);

  // 		if (time > 0) {
  // 			duration = time;
  // 			duration_type = 'session';
  // 		} else if (time + 60 * 5 > 0) {
  // 			duration = time + 60 * 5;
  // 			duration_type = 'delete';
  // 		} else {
  // 			await API.delete(
  // 				`/session/delete?session_id=${session.session_id}`,
  // 				await APIConfig()
  // 			);
  // 			session = null;
  // 		}
  // 	}

  // 	if (duration_type == 'delete' || !session) {
  // 		const last = (
  // 			await API.get(
  // 				`/chat/get-last?type=order&account_id=${to}`,
  // 				await APIConfig()
  // 			)
  // 		).data?.detail;

  // 		if (last) {
  // 			await API.patch(
  // 				`/order/update/${last._id}`,
  // 				JSON.stringify({
  // 					status: 'end',
  // 				}),
  // 				await APIConfig()
  // 			);

  // 			const check = await API.post(
  // 				'/order/check',
  // 				JSON.stringify({
  // 					order_id: last.order_id,
  // 				}),
  // 				await APIConfig()
  // 			);

  // 			const { transaction_id, gross_amount } = check.data || {};

  // 			const { service_price } = last.detail[0].pricing;

  // 			const other_price =
  // 				gross_amount - (service_price - service_price * 0.1);

  // 			await API.post(
  // 				'/bpay/debit',
  // 				JSON.stringify({
  // 					detail: {
  // 						notes: '-',
  // 						cash: gross_amount,
  // 						other_price,
  // 						order_id: transaction_id || last.order_id,
  // 						type_order: transaction_id ? 'bpay' : 'order',
  // 						transaction_detail: {
  // 							id: to,
  // 							name: fullName,
  // 							role: 'customer',
  // 							phone: userPhone,
  // 						},
  // 					},
  // 					phone: engineer.mainPhone,
  // 					fullName: engineer.fullName,
  // 					role: 'engineer',
  // 					account_id: engineer?._id,
  // 				}),
  // 				await APIConfig()
  // 			);
  // 		}
  // 	}

  // 	console.log('sessiontype', session, duration_type);
  // 	if (!session || duration_type == 'delete') {
  // 		setSessionAvailable(false);
  // 	}

  // 	setDuration(duration);
  // 	setDurationType(duration_type);
  // };

  useEffect(() => {
    setTechnician({
      p_image: userImg,
      fullName: "Customer",
      _id: "1213",
      mainPhone: "12312312",
    });
  }, []);

  // console.log('TEch', engineer);
  useEffect(() => {
    if (message) {
      // updateStatus(message).then((data) => {
      //   // console.log("receive", { ...message, ...data });
      //   setLists((l) => [...l, { ...message, ...data }]);
      // });
    }
  }, [message]);

  useEffect(() => {
    (async () => {
      if (messageStatus) {
        const { status, receive, read, from, to } = messageStatus;

        const filter = lists
          .map((d: any, i: number) => ({
            status: d.status,
            index: i,
          }))
          .filter((d: any) => d.status == status - 1);

        // await API.delete('/chat/delete')

        const newLists = lists.map((d: any, i: number) =>
          filter[0] &&
          i >= filter[0]?.index &&
          d.from == `${engineer?._id}` &&
          d.status == status - 1
            ? {
                ...d,
                receive: d.receive || receive,
                read: d.read || read || null,
                status,
              }
            : d
        );

        setLists(newLists);
      }
    })();
  }, [messageStatus]);

  const sendMessage = async (list, body) => {
    const res = {
      data: {
        status: "success",
      },
    };

    if (res.data?.status == "success") {
      const key = `chat_${engineer?._id}_${to}_`;

      const index = parseInt(
        (await AsyncStorage.getItem(key + "length")) || "0"
      );

      if (!index) {
        const list = JSON.parse(
          (await AsyncStorage.getItem("chat_list_123")) || "[]"
        );
        await AsyncStorage.setItem(
          "chat_list_123",
          JSON.stringify(
            [...list, to].filter(
              (d: any, i: number, a: any) => a.indexOf(d) == i
            )
          )
        );
      }

      setLocalMessage(key + index, {
        ...body,
        status: 1,
      });

      setLists([...list, { ...body, status: 1 }]);

      setTotalMessage((t) => t + 1);

      await AsyncStorage.setItem(key + "length", `${index + 1}`);
    }
  };

  const setLocalMessage = async (key, data) => {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  };

  const handleSend = async () => {
    // try {
    setSendLoading(true);
    const date = await Now();
    const from = "1";

    const list = lists;

    const body = {
      from,
      to,
      message: inputMessage,
      chat_id: from + "_" + Date.parse(date),
      sent: date,
      receive: null,
      read: null,
    };

    setLists([...list, { ...body, status: -1 }]);
    // chat.emit("sendMessage", body);

    setInputMessage("");

    sendMessage(list, body);

    setSendLoading(false);
    // } catch (error) {
    // 	console.log('err');
    // 	setSendLoading(false);
    // 	Alert.alert('', 'Periksa koneksi internet', [
    // 		{
    // 			text: 'Tutup',
    // 			onPress: () => null,
    // 			style: 'cancel',
    // 		},
    // 	]);
    // }
  };

  const onScroll = (to: number) => {
    if (to == -1) {
      scroll.current?.scrollToEnd();
    } else {
      scroll.current?.scrollTo({
        y: to,
      });
    }
  };

  const loadChat = async (id) => {
    // checkSession();
    const key = `chat_${id}_${to}_`;

    const chat_length: number = parseInt(
      (await AsyncStorage.getItem(key + "length")) || "0"
    );

    // console.log("chat_length", chat_length);

    setTotalMessage(chat_length);

    const list = [];

    for (let i = 0; i < chat_length; i++) {
      list.push(JSON.parse(await AsyncStorage.getItem(key + i)));
    }

    setLists(list);

    const unread = list
      .map((d: any, i: number) => ({
        status: d.status,
        chat_id: d.chat_id,
        index: i,
        to: d.to,
      }))
      .filter((d: any) => d.status == 2 && d.to == `${id}`);

    const date = await Now();

    // console.log("unread", list);

    const body = unread.map((d) => ({
      id: d.chat_id,
      body: {
        read: date,
        status: 3,
      },
    }));

    // if (body[0]) {
    // 	await API.patch('/chat/update', JSON.stringify(body), await APIConfig());
    // }

    for (const d of unread) {
      await AsyncStorage.setItem(
        key + d.index,
        JSON.stringify({ ...list[d.index], read: date, status: 3 })
      );
    }

    await AsyncStorage.setItem(key + "unread", "0");

    setNewMessageIndex(unread[0]?.index || null);

    setLists(
      list.map((d: any, i: number) =>
        unread[0] && i >= unread[0]?.index
          ? {
              ...d,
              read: date,
              status: 3,
            }
          : d
      )
    );

    setLoadLists(true);
  };

  useEffect(() => {
    (async () => {
      if (engineer?._id && lists[0]) {
        if (!loadLists) {
          const last = parseInt(
            (await AsyncStorage.getItem(
              `chat_last_scroll_${engineer?._id}_${to}`
            )) || "0"
          );

          setLastScroll(last || null);

          if (scroll.current) {
            // console.log("scroll to", last);
            setTimeout(() => {
              onScroll(last || -1);
            }, 500);
          }
        } else {
          console.log("scroll");
          setTimeout(() => {
            onScroll(-1);
          }, 0);
          await AsyncStorage.removeItem(
            `chat_last_scroll_${engineer?._id}_${to}`
          );
        }
      }
    })();
  }, [lists, scroll]);

  useEffect(() => {
    (async () => {
      if (typing) {
        onScroll(-1);
        await AsyncStorage.removeItem(
          `chat_last_scroll_${engineer?._id}_${to}`
        );
      }
    })();
  }, [typing]);

  useEffect(() => {
    if (onlineLists[0]) {
      const i = onlineLists.map((d) => d[0]).indexOf(to);

      if (i !== -1) {
        setOnline(onlineLists[i][1]);
      } else {
        setOnline(false);
      }
    }
  }, [onlineLists]);

  useEffect(() => {
    if (inputMessage) {
      const time = setTimeout(() => {
        console.log("end typing");
      }, 500);

      return () => {
        clearTimeout(time);
      };
    }
  }, [inputMessage]);

  return (
    <View style={{ height: "100%", flex: 1 }}>
      <View // Nav
        style={{
          height: 50,
          backgroundColor: baseColor,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 10,
        }}
      >
        <View // Back
          style={{ justifyContent: "center" }}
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
        </View>
        <View // Name
          style={{
            marginLeft: 10,
            alignItems: "center",
          }}
        >
          <View // Name
          >
            <Text
              style={{
                fontSize: 16,
                color: "white",
                // fontFamily: fontBold,
              }}
            >
              {fullName}
            </Text>
          </View>
          <View // Status
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View // Circle
              style={{
                justifyContent: "center",
                alignItems: "center",
                width: 10,
                height: 10,
                borderRadius: 8,
                backgroundColor: online ? "#038800" : "#888",
                borderWidth: 1,
                borderColor: "#fff",
              }}
            />
            <Text
              style={{
                color: "white",
                fontSize: 13,
                marginLeft: 5,
                // fontFamily: fontLight,
              }}
            >
              {online ? "online" : "Terakhir dilihat beberapa detik yang lalu"}
            </Text>
          </View>
        </View>
        <View // Detail
          style={{ justifyContent: "center" }}
        >
          <TouchableOpacity
            style={{ width: 20, alignItems: "center" }}
            onPress={() => {}}
          >
            <View
              style={{
                height: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: 5,
                  height: 5,
                  backgroundColor: "white",
                  borderRadius: 3,
                }}
              />
              <View
                style={{
                  width: 5,
                  height: 5,
                  backgroundColor: "white",
                  borderRadius: 3,
                }}
              />
              <View
                style={{
                  width: 5,
                  height: 5,
                  backgroundColor: "white",
                  borderRadius: 3,
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View // Content
        style={{ flex: 1 }}
      >
        <ImageBackground
          source={require("../../assets/images/servicehub-doodles.jpg")}
          style={{
            flex: 1,
            justifyContent: "center",

            // opacity: 0.5,
          }}
          imageStyle={{ opacity: 0.5 }}
          resizeMode="cover"
        >
          {durationType != null && (
            <View // Timer
              style={{
                backgroundColor: durationType == "session" ? "#888" : "red",
                width: "100%",
                height: 30,
                position: "absolute",
                opacity: 0.7,
                top: 0,
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <Text style={{ color: "#fff" }}>
                {durationType == "session"
                  ? "Waktu Tersisa: "
                  : "Akan hilang dalam: "}
              </Text>
              <Timer
                duration={duration}
                color={"#fff"}
                size={14}
                onEnd={() => {}}
              />
            </View>
          )}
          <ScrollView
            refreshControl={
              <RefreshControl
                colors={["#038800"]}
                refreshing={false}
                onRefresh={() => {}}
              />
            }
            ref={scroll}
            onMomentumScrollEnd={async ({ nativeEvent }) => {
              const { y } = nativeEvent.contentOffset;
              console.log("scroll", nativeEvent.contentOffset.y);
              if (lastScroll !== y) {
                setLastScroll(y);
                await AsyncStorage.setItem(
                  `chat_last_scroll_${engineer?._id}_${to}`,
                  y.toString()
                );
              }
            }}
          >
            <>
              {route.params?.product && (
                <View
                  style={{
                    margin: 20,
                    backgroundColor: "white",
                    flexDirection: "row",
                    borderRadius: 5,
                    elevation: 2,
                  }}
                >
                  <Image
                    source={productPhoto}
                    style={{ width: 90, height: 90, borderRadius: 5 }}
                  />
                  <View style={{ padding: 10 }}>
                    <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                      HP LaserJet Pro MFP M428fdw
                    </Text>
                    <Text>SN: 8628-6389-1729</Text>
                    <Text>Type: Monochrome</Text>
                  </View>
                </View>
              )}
              <View
                style={{
                  marginTop: -10,
                  // color: "#999",

                  padding: 5,
                  backgroundColor: "white",
                  opacity: 0.5,
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <Text
                  style={{
                    textAlign: "center",
                  }}
                >
                  Mulai Chat Dengan CS
                </Text>
              </View>
            </>
            <FlatList
              data={lists}
              renderItem={({ item, index }) => (
                <Chat
                  selected={selected == index}
                  setSelected={setSelected}
                  me={engineer?._id}
                  item={{
                    ...item,
                    image:
                      item.from == engineer?._id ? engineer?.p_image : p_image,
                    receive: new Date().toISOString(),
                    read: new Date().toISOString(),
                    status: item.status || 1,
                  }}
                  index={index}
                  start={index == newMessageIndex}
                  new_total={new_total || 0}
                  length={lists.length}
                  before={{
                    user: lists[index - 1]?.from,
                    date: lists[index - 1]?.sent || new Date().toISOString(),
                  }}
                />
              )}
            />
            {typing && (
              <View // Image
                style={{
                  alignItems: "center",
                  // marginTop: index == 0 ? 10 : 2,
                  marginBottom: 10,
                  paddingHorizontal: 10,
                  alignSelf: "flex-start",
                  flexDirection: "row",
                }}
              >
                {lists.length && lists[lists.length - 1].from === name && (
                  <Image
                    source={{
                      uri: IMAGE_API + "/" + p_image,
                    }}
                    style={{
                      width: 30,
                      height: 30,
                      backgroundColor: "#eee",
                      borderRadius: 15,
                      borderWidth: 1,
                      borderColor: "#ddd",
                    }}
                  />
                )}
                <Text
                  style={{
                    //   fontFamily: fontLight,
                    color: "#888",
                    marginHorizontal: 10,
                  }}
                >
                  Sedang mengetik ...
                </Text>
              </View>
            )}
          </ScrollView>
        </ImageBackground>
      </View>
      <View // <<
        style={{
          position: "absolute",
          width: 30,
          height: 30,
          borderRadius: 15,
          bottom: 5,
          right: 10,
        }}
      >
        <TouchableOpacity
          onPress={() => onScroll(-1)}
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              transform: [{ rotate: "-90deg" }],
              fontSize: 20,
              fontWeight: "bold",
              color: "grey",
            }}
          >
            {"<<"}
          </Text>
        </TouchableOpacity>
      </View>

      <View // Footer
        style={{
          height: 60,
          backgroundColor: baseColor,
          padding: 10,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/icons8-add-96.png")}
          style={{ width: 20, height: 20, marginRight: 5 }}
        />
        <TextInput
          // onEndEditing={handleSend}
          editable={sessionAvailable}
          multiline
          onChangeText={setInputMessage}
          value={inputMessage}
          style={{
            // fontFamily: fontLight,
            height: 40,
            flex: 1,
            fontSize: 14,
            borderRadius: 10,
            backgroundColor: "#fff",
            paddingHorizontal: 10,
            paddingRight: 30,
            fontFamily: "poppinRegular",
          }}
          placeholder="Kirim chat..."
        />
        <View style={{ position: "absolute", right: 100, zIndex: 1 }}>
          <TouchableOpacity>
            <Image
              source={require("../../assets/icons8-fat-emoji-64.png")}
              style={{ width: 20, height: 20 }}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          // onPress={handleSend}
          style={{
            marginLeft: 10,
            width: 30,
            height: 30,
            marginTop: 5,
          }}
        >
          <Image
            source={require("../../assets/icons8-camera-96.png")}
            style={{ width: "75%", height: "75%" }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            if (sessionAvailable) {
              handleSend();
            }
          }}
          style={{
            marginLeft: 10,
            width: 30,
            height: 30,
            marginTop: 5,
          }}
        >
          <Image
            source={require("../../assets/icons8-sent-96.png")}
            style={{ width: "75%", height: "75%" }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatDetailWithUser;

const Chat = ({
  item,
  index,
  length,
  before,
  start,
  new_total,
  me,
  selected,
  setSelected,
}) => {
  const dateCompare = (now, before) => {
    // console.log(now, before);
    const date = (d) => new Date(d).getDate();
    const month = (m) => new Date(m).getMonth();
    if (date(now) == date(before) && month(now) == month(before)) return true;
    return false;
  };

  return (
    <>
      <View
        style={{
          marginHorizontal: 10,
          marginVertical: 3,
          marginTop: index == 0 ? 10 : 0,
        }}
      >
        {!dateCompare(item.sent || new Date().toISOString(), before.date) && (
          <View style={{ alignItems: "center", marginVertical: 30 }}>
            <Text
              style={{
                // fontFamily: fontLight,
                fontSize: 12,
                color: "#888",
              }}
            >
              {dateFormat(item.sent || new Date().toISOString(), "DDDD")}{" "}
              {dateFormat(
                item.sent || new Date().toISOString(),
                "DD MMMM YYYY"
              )}
            </Text>
          </View>
        )}

        {start && (
          <View
            style={{
              width: Dimensions.get("window").width,
              marginVertical: 10,
              height: 30,
              zIndex: 1,
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: "50%",
                backgroundColor: "#aaa",
                height: "100%",
                borderRadius: 20,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: "#888",
                  fontSize: 12,
                  //   fontFamily: fontLight
                }}
              >
                <Text
                  style={{
                    fontWeight: "bold",
                    color: "#555",
                  }}
                >
                  {new_total}
                </Text>{" "}
                pesan baru
              </Text>
            </View>
          </View>
        )}

        <View // Container
        >
          {(item.from !== before.user ||
            !dateCompare(
              item.sent || new Date().toISOString(),
              before.date
            )) && (
            <View // Image
              style={{
                alignItems: item.from !== me ? "flex-start" : "flex-end",
                // marginTop: index == 0 ? 10 : 2,
                position: "absolute",
                alignSelf: item.from !== me ? "flex-start" : "flex-end",
                zIndex: 1,
              }}
            >
              <Image
                source={{ uri: IMAGE_API + "/" + item.image }}
                style={{
                  width: 30,
                  height: 30,
                  backgroundColor: "#eee",
                  borderRadius: 15,
                  borderWidth: 1,
                  borderColor: "#ddd",
                }}
              />
            </View>
          )}

          <TouchableOpacity // 1
            onLongPress={() => setSelected(index)}
            onLayout={(e) => {
              const layout = e.nativeEvent.layout;
              // yKey.push(layout.y);
              // console.log("y", layout.y);
            }}
            style={{
              marginTop:
                item.from !== before.user ||
                !dateCompare(item.sent || new Date().toISOString(), before.date)
                  ? 15
                  : 0,
              // marginBottom: index == length - 1 ? 10 : 0,
              paddingHorizontal: 10,
              width: "100%",
              flexDirection: "row",
              justifyContent: item.from !== me ? "flex-start" : "flex-end",
              alignItems: "flex-end",
            }}
          >
            {item.from === me && (
              <>
                <Text
                  style={{
                    //   fontFamily: fontLight,
                    fontSize: 10,
                    color: "#888",
                  }}
                >
                  {dateFormat(
                    item.sent || new Date().toISOString(),
                    "hh:mm",
                    "id"
                  )}
                </Text>
                <Image
                  source={tick(item.status)}
                  style={{
                    width: 15,
                    height: 15,
                    marginLeft: 5,
                    marginRight: 10,
                  }}
                />
              </>
            )}
            <Text
              style={{
                //   fontFamily: fontLight,
                color: "white",
                backgroundColor: item.from !== me ? baseColor : "grey",
                paddingVertical: 5,
                paddingHorizontal: 20,
                minWidth: "10%",
                maxWidth: "80%",
                borderRadius: 15,
              }}
            >
              {item.message}
            </Text>
            {item.from !== me && (
              <Text
                style={{
                  // fontFamily: fontLight,
                  fontSize: 10,
                  marginHorizontal: 10,
                  color: "#888",
                }}
              >
                {dateFormat(
                  item.sent || new Date().toISOString(),
                  "hh:mm",
                  "id"
                )}
              </Text>
            )}
          </TouchableOpacity>

          {selected && (
            <View
              onTouchEnd={() => selected && setSelected(null)}
              style={{
                backgroundColor: "blue",
                width: "100%",
                height: "100%",
                opacity: 0.2,
                position: "absolute",
              }}
            />
          )}
        </View>
      </View>
    </>
  );
};
