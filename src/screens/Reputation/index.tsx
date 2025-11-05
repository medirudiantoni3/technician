import React, { useState, useRef } from "react";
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
  Pressable,
} from "react-native";
import { borderWidth, flexDirection, justifyContent } from "styled-system";
import Icon from "react-native-vector-icons/FontAwesome5";

import { getAllProduct } from "../../controllers/ProductController";
import {
  getBalance,
  getOrdersByStatus,
} from "../../controllers/DashboardController";
import { useFonts } from "expo-font";

const Reputation = ({ navigation }) => {
  const [showOption, setShowOption] = useState(false);
  const [list, setList] = useState([1]);
  const getProduct = () => {};
  const handleClose = () => {
    setShowOption(false);
  };
  const [fontsLoaded] = useFonts({
    poppinBold: require("../../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../../assets/poppins/Poppins-Light.ttf"),
  });
  return (
    <>
      {fontsLoaded && (
        <View style={styles.container}>
          <View
            style={{
              paddingHorizontal: 20,
              alignContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ marginTop: 60, fontSize: 25 }}>Coming Soon</Text>
          </View>
        </View>
      )}
    </>
  );
};

export default Reputation;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    paddingTop: 10,
    backgroundColor: "#fff",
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
