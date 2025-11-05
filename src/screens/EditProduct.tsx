import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
} from "react-native";
import examPhoto from "../assets/images/examPhoto.jpeg";
import navRight from "../assets/right.png";
import info from "../assets/info.png";

// import star from "../assets/star.png";

const EditProduct = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [list, setList] = useState([1, 2, 3]);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
  return (
    <>
      <View style={styles.container}>
        <View // Nav Back
          style={{
            ...styles.row,
            alignItems: "center",
          }}
        >
          <TouchableOpacity onPress={() => Actions.pop()}>
            <Image
              source={navRight}
              style={{
                width: 30,
                height: 30,
                transform: [{ rotate: "180deg" }],
                marginRight: 5,
              }}
            />
          </TouchableOpacity>
          <Text style={{ ...styles.bold, fontSize: 15 }}>Ubah Produk</Text>
          <TouchableOpacity>
            <Text
              style={{
                ...styles.bold,
                marginLeft: 150,
                fontSize: 15,
                color: "#4dbe48",
              }}
            >
              Selesai
            </Text>
          </TouchableOpacity>
        </View>
        <View // Content
          style={{ paddingVertical: 15 }}
        >
          <Text style={{ ...styles.bold, fontSize: 15 }}>
            Yuk, isi informasi produkmu
          </Text>
          <View //foto produk dan tambah produk view
            style={{
              paddingVertical: 15,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ ...styles.bold, fontSize: 13 }}>Foto Produk</Text>
            <TouchableOpacity style={{ flexDirection: "row" }}>
              <Text style={{ color: "#4dbe48", fontSize: 13 }}>
                Tambah Foto
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              paddingVertical: 10,
              alignItems: "center",
            }}
          >
            {list.map(() => (
              <View
                style={{
                  borderWidth: 1,
                  height: 42,
                  width: 42,
                  marginRight: 10,
                  borderRadius: 5,
                  borderColor: "#4dbe48",
                }}
              >
                {/* <TouchableOpacity>
                                <Image/>
                            </TouchableOpacity> */}
                <Image
                  source={examPhoto}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 5,
                  }}
                />
              </View>
            ))}
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 15,
            }}
          >
            <Text style={{ ...styles.bold, fontSize: 13 }}>Detail Produk</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 13, color: "#4dbe48" }}>Ubah</Text>
            </TouchableOpacity>
          </View>
          <View style={{}}>
            <View>
              <Text style={{ color: "#ccc", fontSize: 13 }}>Nama produk</Text>
              <Text style={{ fontSize: 13 }}>Epson A</Text>
            </View>
            <View style={{ marginTop: 10 }}>
              <Text style={{ color: "#ccc", fontSize: 13 }}>Harga</Text>
              <Text style={{ fontSize: 13 }}>Rp. 12.000.000</Text>
            </View>
            <View style={{ marginTop: 10 }}>
              <Text style={{ color: "#ccc", fontSize: 13 }}>Stok</Text>
              <Text style={{ fontSize: 13 }}>100</Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              borderBottomWidth: 1,
              paddingVertical: 15,
              borderBottomColor: "#CCC",
            }}
          >
            <Text style={{ ...styles.bold, fontSize: 13 }}>
              Deskripsi Produk
            </Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 13, color: "#4dbe48" }}>Ubah</Text>
            </TouchableOpacity>
          </View>
          <View //variant tambah view
            style={{
              paddingVertical: 15,
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ ...styles.bold, fontSize: 13 }}>Varian</Text>
              <TouchableOpacity>
                <Text style={{ fontSize: 13, color: "#4dbe48" }}>Tambah</Text>
              </TouchableOpacity>
            </View>
            <View //View Tips atur stok
              style={{
                borderWidth: 1,
                padding: 5,
                borderRadius: 10,
                marginTop: 15,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Image source={info} style={{ width: 30, height: 30 }} />
              <Text style={{ fontSize: 12 }}>
                Tips atur stok & harga dengan fitur Varian
              </Text>
            </View>
          </View>
          <View //
            style={{
              paddingVertical: 15,
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ ...styles.bold, fontSize: 13 }}>
              Detail Pengiriman
            </Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 13, color: "#4dbe48" }}>Ubah</Text>
            </TouchableOpacity>
          </View>
          <View //promosi dan ubah view
            style={{
              paddingVertical: 15,
              borderBottomColor: "#ccc",
              borderBottomWidth: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ ...styles.bold, fontSize: 13 }}>Promosi</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 13, color: "#4dbe48" }}>Ubah</Text>
            </TouchableOpacity>
          </View>
          <View //status produk
            style={{
              paddingVertical: 15,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View>
              <Text style={{ ...styles.bold, fontSize: 13 }}>
                Status Produk
              </Text>
              <Text style={{ width: 250, fontSize: 12 }}>
                Jika status aktif, berarti produkmu dapat dicari pembeli
              </Text>
            </View>
            <Switch
              trackColor={{ false: "#767577", true: "#81b0ff" }}
              thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSwitch}
              value={isEnabled}
            />
          </View>
        </View>
      </View>
    </>
  );
};

export default EditProduct;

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
