import LoadingIndicator from "@component/LoadingIndicator";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
  Alert,
  Dimensions,
  TextInput,
  FlatList,
} from "react-native";
// import { FlatList } from "react-native-gesture-handler";
import {
  getNotifications,
  updateNotif,
} from "@controllers/NotificationController";
import Icon from "react-native-vector-icons/AntDesign";
import moment from "moment";
import { baseColor } from "@utils/index";
import { moderateScale } from "@utils/responsive";

const Notifications = ({ navigation, route }) => {
  const { notifications, token } = route.params;
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>({});
  const [modalVisible, setModalVisible] = useState(false);

  const updateOpened = (id) => {
    updateNotif(token, id).then((res) => console.log(res.data.status));
  };
  const renderItem = ({ item, index }) => {
    return (
      <Pressable
        style={{
          flexDirection: "row",
          padding: 10,
          borderBottomWidth: 1,
          borderBottomColor: "#ccc",
          borderStyle: "dashed",
          backgroundColor: item.opened ? "#fff" : "#faf8b6",
          width: Dimensions.get("window").width,
        }}
        key={index}
        onPress={() => {
          if (!item.opened) {
            updateOpened(item._id);
          }
          if (item.detail.toScreen == "listNotification") {
            setSelectedItem(item.detail);
            setModalVisible(true);
          } else {
            navigation.navigate(item.detail.toScreen, {
              items: item.detail,
              token: token,
            });
          }
        }}
      >
        <View
          style={{
            width: "100%",
          }}
        >
          <View
            style={{
              borderBottomColor: baseColor,
              borderBottomWidth: 1,
              paddingVertical: 5,
              width: "100%",
            }}
          >
            <Text
              style={{
                fontSize: moderateScale(14),
                fontWeight: "bold",
              }}
            >
              {item.title}
            </Text>
          </View>
          <Text style={{ marginTop: 15 }}>{item.text}</Text>
          <Text
            style={{
              fontSize: moderateScale(12),
              color: "#999",
              marginTop: 10,
            }}
          >
            <Icon
              size={15}
              name={"calendar"}
              style={{ color: "#999", marginRight: 5 }}
            />
            {moment(item.created_at).format("LLL")}
          </Text>
        </View>
      </Pressable>
    );
  };
  if (loading) {
    return (
      <View style={[styles.container, styles.horizontal]}>
        <LoadingIndicator />
      </View>
    );
  }
  return (
    <View
      style={{
        backgroundColor: "white",
        height: "100%",
        width: "100%",
        padding: 5,
      }}
    >
      <FlatList renderItem={renderItem} data={notifications && notifications} />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
          setSelectedItem({});
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Pressable
              style={{ position: "absolute", right: 0, padding: 10 }}
              onPress={() => setModalVisible(!modalVisible)}
            >
              <Icon size={20} name={"close"} style={{ color: baseColor }} />
            </Pressable>
            <Text style={styles.title}>{selectedItem.title}</Text>
            <Text style={styles.body}>{selectedItem.body}</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },

  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
  modalView: {
    width: Dimensions.get("window").width / 1.3,
    height: Dimensions.get("window").height / 2,
    backgroundColor: "white",
    elevation: 1,
    borderRadius: 5,
    padding: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: moderateScale(20),
    marginTop: 10,
  },
  body: {
    marginTop: 20,
    fontSize: moderateScale(12),
  },
});
export default Notifications;
