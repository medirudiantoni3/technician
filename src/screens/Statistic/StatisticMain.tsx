import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
  ScrollView,
} from "react-native";
// import examPhoto from "../assets/images/examPhoto.jpeg";
import navRight from "../../assets/right.png";
import calendar from "../../assets/calendar.png";
import more from "../../assets/more.png";
import info from "../../assets/info.png";

import ChartNetIncome from "../../component/ChartNetIncome";
import StoreStatistic from "../../component/statistic/StoreStatistic";
import ProductStatistic from "../../component/statistic/ProductStatistic";
import OperationalStatistic from "../../component/statistic/OperationalStatistic";
import BuyerStatistic from "../../component/statistic/BuyerStatistic";
import { color } from "styled-system";

// import star from "../assets/star.png";

const StatisticMain = () => {
  const [active, setActive] = useState("Toko");
  return (
    <>
      <View style={styles.container}>
        <View // Nav Back
          style={{
            ...styles.row,
            alignItems: "center",
            width: "100%",
          }}
        >
          <TouchableOpacity onPress={() => Actions.pop()}>
            <Image
              source={navRight}
              style={{
                width: 30,
                height: 30,
                transform: [{ rotate: "180deg" }],
              }}
            />
          </TouchableOpacity>
          <View>
            <Text style={{ ...styles.bold, fontSize: 15 }}>Statistik</Text>
            <Text style={{ fontSize: 10, color: "#ccc" }}>
              Hari ini (23 Agustus 00:00 - 13:00)
            </Text>
          </View>
          <View
            style={{
              ...styles.row,
              marginLeft: 80,
            }}
          >
            <TouchableOpacity>
              <Image
                source={calendar}
                style={{ ...styles.ico, marginRight: 10 }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image source={more} style={{ ...styles.ico }} />
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            ...styles.row,
            paddingVertical: 20,
            justifyContent: "space-between",
            paddingHorizontal: 20,
            borderBottomWidth: 1,
            borderBottomColor: "#ccc",
          }}
        >
          <TouchableOpacity onPress={() => setActive("Toko")}>
            <Text
              style={{
                ...styles.bold,
                color: active === "Toko" ? "#4dbe48" : "#ccc",
              }}
            >
              Toko
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActive("Product")}>
            <Text
              style={{
                ...styles.bold,
                color: active === "Product" ? "#4dbe48" : "#ccc",
              }}
            >
              Produk
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActive("Operational")}>
            <Text
              style={{
                ...styles.bold,
                color: active === "Operational" ? "#4dbe48" : "#ccc",
              }}
            >
              Operasional
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActive("Buyer")}>
            <Text
              style={{
                ...styles.bold,
                color: active === "Buyer" ? "#4dbe48" : "#ccc",
              }}
            >
              Pembeli
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          {active === "Toko" && <StoreStatistic />}
          {active === "Product" && <ProductStatistic />}
          {active === "Operational" && <OperationalStatistic />}
          {active === "Buyer" && <BuyerStatistic />}
        </ScrollView>
      </View>
    </>
  );
};

export default StatisticMain;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    paddingHorizontal: 20,
    paddingTop: 30,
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
