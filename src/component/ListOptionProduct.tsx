import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import close from "../assets/close.png";
import { borderWidth, flexDirection, justifyContent } from "styled-system";
import { moderateScale } from "@utils/responsive";

// import star from "../assets/star.png";

const ListOptionProduct = ({ handleClose, navigation }) => {
  return (
    <>
      <View style={styles.container} onTouchEnd={handleClose}></View>
      <View style={styles.container2}>
        <View
          style={{
            flexDirection: "row",
            marginTop: 10,
            paddingBottom: 10,
            borderBottomWidth: 1,
            alignItems: "center",
          }}
        >
          <TouchableOpacity onPress={handleClose}>
            <Image source={close} style={{ width: 30, height: 30 }} />
          </TouchableOpacity>
          <Text
            style={{
              ...styles.bold,
              fontSize: moderateScale(15),
              marginLeft: 5,
            }}
          >
            Atur
          </Text>
        </View>
        <View
          style={{
            borderBottomWidth: 1,
            paddingBottom: 5,
            paddingTop: 5,
          }}
        >
          <TouchableOpacity onPress={() => navigation.navigate("editProduct")}>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Edit Produk
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Duplikat Produk
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Pengingat Stok
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Hapus
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{ paddingTop: 10 }}>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Iklankan Produk
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Buat Brodcast Chat
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Atur Cashback
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                fontSize: moderateScale(13),
                marginBottom: 2,
              }}
            >
              Jadikan Produk Unggulan
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default ListOptionProduct;

const styles = StyleSheet.create({
  container: {
    zIndex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "black",
    opacity: 0.5,
    position: "absolute",
  },
  container2: {
    position: "absolute",
    width: "100%",
    height: "35%",
    backgroundColor: "white",
    zIndex: 2,
    bottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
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
});
