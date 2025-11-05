import React, { useState, useRef, useEffect } from "react";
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
  StatusBar,
  Button,
  Pressable,
} from "react-native";

import { getAllProduct } from "../../controllers/ProductController";

import examPhoto from "../../assets/images/MFP-E72525dn.jpg";
import search from "../../assets/icons/search_64px.png";

import { API, currency, IMAGE_API, baseColor } from "../../utils/index";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";

// import star from "../assets/star.png";

const ProductList = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    poppinBold: require("../../assets/poppins/Poppins-Bold.ttf"),
    poppinRegular: require("../../assets/poppins/Poppins-Regular.ttf"),
    poppinSemiBold: require("../../assets/poppins/Poppins-SemiBold.ttf"),
    poppinLight: require("../../assets/poppins/Poppins-Light.ttf"),
  });
  const [showOption, setShowOption] = useState(false);
  const [list, setList] = useState([]);
  const data = [
    {
      id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
      title: "First Item",
    },
    {
      id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
      title: "Second Item",
    },
    {
      id: "58694a0f-3da1-471f-bd96-145571e29d72",
      title: "Third Item",
    },
  ];
  const renderItem = ({ item, index }) => {
    return (
      <>
        {fontsLoaded && (
          <View
            style={{
              minWidth: Dimensions.get("window").width / 1.1,
              minHeight: 120,
              margin: 10,
              borderWidth: 0.3,
              borderColor: "#999",
              borderRadius: 5,
              zIndex: 10,
              // float: 'left',
              flexDirection: "row",
            }}
            key={index}
          >
            <Image
              source={examPhoto}
              style={{ width: 119, height: 119, borderRadius: 6 }}
            />
            <View style={{ margin: 10 }}>
              <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                Contoh Produk {index + 1}
              </Text>
              <Text>Detail Produk {index + 1}</Text>
              <Text>Fitur Produk {index + 1}</Text>
              <Pressable
                style={{
                  backgroundColor: baseColor,
                  padding: 5,
                  borderRadius: 5,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={() => navigation.navigate("productDetail")}
              >
                <Text style={{ color: "white" }}>Detail</Text>
              </Pressable>
            </View>
          </View>
        )}
      </>
    );
  };
  return (
    <>
      <StatusBar
        backgroundColor={baseColor}
        translucent={false}
        barStyle={"light-content"}
      />
      <View style={styles.container}>
        <View style={{ paddingHorizontal: 20 }}>
          <View //search
            style={{
              flexDirection: "row",
              alignItems: "center",
              ...styles.bold,
              width: "100%",
              height: 40,
              padding: 0,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: "#cccc",
            }}
          >
            <Image
              source={search}
              style={{
                width: 30,
                height: 30,
                marginLeft: 10,
              }}
            />
            <TextInput
              style={{
                ...styles.bold,
                marginLeft: 5,
                fontSize: 12,
                width: "100%",
              }}
              placeholder={"Cari Produk..."}
              // source
            />
          </View>
        </View>
        {/* <Text style={{ margin: 30 }}>Produk belum tersedia</Text> */}
        <View
          style={{
            alignItems: "center",
          }}
        >
          <FlatList
            style={{
              backgroundColor: "#fff",
              marginBottom: 40,
            }}
            showsVerticalScrollIndicator={true}
            numColumns={1}
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            initialNumToRender={5}
          />
        </View>
      </View>
    </>
  );
};

export default ProductList;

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
