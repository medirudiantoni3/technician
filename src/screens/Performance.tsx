import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import ListOptionProduct from "../component/ListOptionProduct";
import warning from "../assets/error_64px.png";
import navRight from "../assets/right.png";
import info from "../assets/info.png";
import bg from "../assets/images/background1.jpg";
import crown from "../assets/crown_64px.png";
import right from "../assets/right.png";

import { LearnMoreLinks } from "react-native/Libraries/NewAppScreen";

const PerformanceStore = () => {
  const [showOption, setShowOption] = useState(false);
  const performa = 2;
  const handleClose = () => {
    setShowOption(false);
  };
  return (
    <>
      <View style={styles.container}>
        <View // Nav Back
          style={{
            ...styles.row,
            alignItems: "center",
            paddingHorizontal: 20,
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
          <Text style={{ ...styles.bold, fontSize: 15 }}>Performa Toko</Text>
          <TouchableOpacity>
            <Image
              source={warning}
              style={{
                width: 30,
                height: 30,
                marginLeft: 120,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              source={info}
              style={{
                width: 30,
                height: 30,
                marginLeft: 25,
              }}
            />
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ paddingHorizontal: 20, paddingVertical: 15 }}>
            <View //card
              style={{
                height: 200,
              }}
            >
              <Image
                source={bg}
                style={{
                  position: "absolute",
                  resizeMode: "cover",
                  width: 320,
                  height: 198,
                  borderRadius: 10,
                }}
              />
              <View
                style={{
                  padding: 10,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    ...styles.bold,
                    fontSize: 15,
                    color: "white",
                  }}
                >
                  Level 1
                </Text>
                <View //rating
                  style={{
                    paddingHorizontal: 20,
                  }}
                >
                  <View>
                    <View // front
                      style={{
                        ...styles.row,
                        position: "absolute",
                        zIndex: 1,
                        overflow: "hidden",
                      }}
                    >
                      {performa >= 1 && (
                        <View
                          style={{
                            height: 10,
                            width: 30,
                            marginRight: 2,
                            backgroundColor: "red",
                            borderTopLeftRadius: 10,
                            borderBottomLeftRadius: 10,
                          }}
                        />
                      )}
                      {performa >= 2 && (
                        <View
                          style={{
                            height: 10,
                            width: 30,
                            marginRight: 2,
                            backgroundColor: "red",
                          }}
                        />
                      )}
                      {performa >= 3 && (
                        <View
                          style={{
                            height: 10,
                            width: 30,
                            marginRight: 2,
                            backgroundColor: "red",
                          }}
                        />
                      )}
                      {performa >= 4 && (
                        <View
                          style={{
                            height: 10,
                            width: 30,
                            marginRight: 2,
                            backgroundColor: "red",
                            borderTopRightRadius: 10,
                            borderBottomRightRadius: 10,
                          }}
                        />
                      )}
                    </View>
                    <View // back
                      style={{
                        ...styles.row,
                      }}
                    >
                      <View
                        style={{
                          height: 10,
                          width: 30,
                          marginRight: 2,
                          backgroundColor: "black",
                          opacity: 0.5,
                          borderTopLeftRadius: 10,
                          borderBottomLeftRadius: 10,
                        }}
                      />
                      <View
                        style={{
                          height: 10,
                          width: 30,
                          marginRight: 2,
                          backgroundColor: "black",
                          opacity: 0.5,
                        }}
                      />
                      <View
                        style={{
                          height: 10,
                          width: 30,
                          marginRight: 2,
                          backgroundColor: "black",
                          opacity: 0.5,
                        }}
                      />
                      <View
                        style={{
                          height: 10,
                          width: 30,
                          backgroundColor: "black",
                          opacity: 0.5,
                          borderTopRightRadius: 10,
                          borderBottomRightRadius: 10,
                        }}
                      />
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 10 }}>
                <Text>Skor Performa Toko</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text>Rating</Text>
                  <Text>65/100</Text>
                </View>
              </View>
              <View style={{ padding: 10 }}>
                <Text>Tingkatkan terus kualitas tokomu, yuk!</Text>
                <Text style={{ fontSize: 10 }}>
                  Ayo tingkatkan terus kualitas layanan dan penjualan tokomu
                  dengan menggunakan berbagai fitur dan promosi!
                </Text>
              </View>
            </View>
            <View //tgl update
              style={{
                padding: 10,
                borderBottomWidth: 1,
                borderBottomColor: "#ccc",
              }}
            >
              <Text>Periode Performa: 31 Mei 2021 - 28 Agu 2021</Text>
              <Text style={{ fontSize: 12, color: "#ccc" }}>
                Update selanjutnya: 6 Sep 2021
              </Text>
            </View>
            <View
              style={{
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#ccc",
                marginTop: 10,
              }}
            >
              <View // tingkat kesuksesan pesanan
                style={{
                  padding: 10,
                  borderBottomColor: "#ccc",
                  borderBottomWidth: 1,
                }}
              >
                <Text>Tingkat kesuksesan pesanan</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>-</Text>
                  <Text>Target 94%</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>

              <View //  kecepatan membalas chat
                style={{
                  padding: 10,
                  borderBottomColor: "#ccc",
                  borderBottomWidth: 1,
                }}
              >
                <Text>Kecepatan membalas chat dan diskusi</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>-</Text>
                  <Text>Target 59 menit</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>

              <View // kecepatan mengirim pesanan
                style={{
                  padding: 10,
                  borderBottomColor: "#ccc",
                  borderBottomWidth: 1,
                }}
              >
                <Text>Kecepatan mengirim pesanan </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>-</Text>
                  <Text>Target 359 menit</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>

              <View // tingkat membalas chat dan diskusi
                style={{
                  padding: 10,
                  borderBottomColor: "#ccc",
                  borderBottomWidth: 1,
                }}
              >
                <Text>Tingkat membalas chat dan diskusi</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>100%</Text>
                  <Text>Target 94%</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>

              <View // ulasan produk dengan bintang 4+
                style={{
                  padding: 10,
                  borderBottomColor: "#ccc",
                  borderBottomWidth: 1,
                }}
              >
                <Text>Ulasan produk dengan bintang 4+</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>-</Text>
                  <Text>Target 95%</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>

              <View // jumlah pembeli
                style={{
                  padding: 10,
                  borderBottomColor: "#ccc",
                  borderBottomWidth: 1,
                }}
              >
                <Text>Jumlah pembeli</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>-</Text>
                  <Text>Target 3 orang</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>

              <View // ulasan produk dengan bintang 4+
                style={{
                  padding: 10,
                }}
              >
                <Text>Membuka Service Hub Seller dalam 90 hari</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10,
                    alignItems: "center",
                  }}
                >
                  <Text>20 hari</Text>
                  <Text>Target 30 hari</Text>
                  <Image source={right} style={{ ...styles.ico }} />
                </View>
              </View>
            </View>
            <View
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 10,
                marginTop: 10,
                borderRadius: 10,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  borderBottomWidth: 1,
                  padding: 10,
                }}
              >
                <Image
                  source={crown}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 50,
                    backgroundColor: "#4dbe48",
                  }}
                />
                <View style={{ marginLeft: 10 }}>
                  <Text>Status tokomu saat ini</Text>
                  <Text>Power Merchant</Text>
                </View>
                <Image
                  source={right}
                  style={{ ...styles.ico, marginLeft: 90 }}
                />
              </View>
              <View>
                <Text>
                  Nikmati berbagi keuntungan eksklusif dengan gabungan PM PRO,
                  Yuk!
                </Text>
              </View>
              <View>
                <Text>
                  Tingkatkan Performa min. 70 dengan memperhatikan tips untuk
                  capai performa maksimal dan daftar PM PRO, ya.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default PerformanceStore;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    // paddingHorizontal: 20,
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
