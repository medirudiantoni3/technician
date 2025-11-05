import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import navRight from "../assets/right.png";
import star from "../assets/yellowStar.png";
import love from "../assets/love.png";

import exProduct from "../assets/images/exProduct.png";
import { moderateScale } from "@utils/responsive";

const EditProfile = () => {
  return (
    <View style={styles.container}>
      <View // Content Container
        style={{ paddingVertical: 20 }}
      >
        <View // Change Photo
          style={{
            ...styles.row,
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <View // Text, Image, Button
            style={{ alignItems: "center" }}
          >
            <Text style={{ ...styles.bold, fontSize: moderateScale(10) }}>
              Foto Profil
            </Text>
            <View
              style={{
                ...styles.circle,
                marginVertical: 10,
                backgroundColor: "red",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ ...styles.bold, color: "white" }}>V</Text>
            </View>
            <TouchableOpacity style={{ width: 40 }}>
              <Text
                style={{ textAlign: "center", fontSize: moderateScale(10) }}
              >
                Tambah Foto
              </Text>
            </TouchableOpacity>
          </View>
          <View // Desc
          >
            <Text style={{ fontSize: moderateScale(10) }}>
              Pasang foto yang oke! Semua orang bakal bisa lihat.
            </Text>
          </View>
        </View>
        <View // Nama Perusahaan
          style={{
            ...styles.row,
            justifyContent: "space-between",
            paddingVertical: 10,
            borderTopWidth: 1,
            borderColor: "#ddd",
          }}
        >
          <View // Content
            style={{ width: "100%" }}
          >
            <Text style={{ fontSize: moderateScale(13), ...styles.bold }}>
              Nama Perusahaan
            </Text>
            <TextInput
              style={{
                ...styles.bold,
                width: "100%",
                height: 30,
                padding: 0,
                fontSize: moderateScale(12),
              }}
              value="PT. Vanectro"
              placeholder="Name"
            />
          </View>
          <View // Clear
          >
            <TouchableOpacity>
              <Text style={{ fontSize: moderateScale(13), color: "#ccc" }}>
                X
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View // Email
          style={{
            ...styles.row,
            justifyContent: "space-between",
            paddingVertical: 10,
            borderTopWidth: 1,
            borderColor: "#ddd",
          }}
        >
          <View // Content
            style={{ width: "100%" }}
          >
            <Text style={{ fontSize: moderateScale(13), ...styles.bold }}>
              Email
            </Text>
            <TextInput
              style={{
                ...styles.bold,
                width: "100%",
                height: 30,
                padding: 0,
                fontSize: moderateScale(12),
              }}
              value="vanectro@gmail.com"
              placeholder="Name"
            />
          </View>

          <View // Clear
            style={{ display: "none" }}
          >
            <TouchableOpacity>
              <Text style={{ fontSize: moderateScale(18), color: "#ccc" }}>
                X
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View // Alamat
          style={{
            ...styles.row,
            justifyContent: "space-between",
            paddingVertical: 10,
            borderTopWidth: 1,
            borderColor: "#ddd",
          }}
        >
          <View // Content
            style={{ width: "100%" }}
          >
            <Text style={{ fontSize: moderateScale(13), ...styles.bold }}>
              Alamat
            </Text>
            <TextInput
              style={{
                ...styles.bold,
                width: "100%",
                height: 30,
                padding: 0,
                fontSize: moderateScale(12),
              }}
              value="Grand Galaxy"
              placeholder="Name"
            />
          </View>
          <View // Clear
            style={{ display: "none" }}
          >
            <TouchableOpacity>
              <Text style={{ fontSize: moderateScale(18), color: "#ccc" }}>
                X
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View // Nomor Telepon
          style={{
            ...styles.row,
            justifyContent: "space-between",
            paddingVertical: 10,
            borderTopWidth: 1,
            borderColor: "#ddd",
          }}
        >
          <View // Content
            style={{ width: "100%" }}
          >
            <Text style={{ fontSize: moderateScale(13), ...styles.bold }}>
              Nomor Telepon
            </Text>
            <TextInput
              style={{
                ...styles.bold,
                width: "100%",
                height: 30,
                padding: 0,
                fontSize: moderateScale(12),
              }}
              value="+62 81231315757"
              placeholder="Name"
            />
          </View>
          <View // Clear
            style={{ display: "none" }}
          >
            <TouchableOpacity>
              <Text style={{ fontSize: moderateScale(18), color: "#ccc" }}>
                X
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EditProfile;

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
  bold: {
    fontWeight: "bold",
  },
  sb: {
    justifyContent: "space-between",
  },
});
