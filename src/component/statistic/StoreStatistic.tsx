import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import ChartNetIncome from "../ChartNetIncome";

const StoreStatistic = () => {
    return (
        <>
            <View style={{ paddingVertical: 15 }}>
                <Text style={{ ...styles.bold, fontSize: 13 }}>
                    Ringkasan statistik
                </Text>
                <Text style={{ color: "#ccc", fontSize: 11 }}>
                    Rutin pantau perkembangan toko untuk tingkatkan penjualanmu.
                </Text>
            </View>
            <View
                style={{
                    ...styles.row,
                    marginBottom: 10,
                    justifyContent: "space-between",
                }}
            >
                <View style={{ width: 150 }}>
                    <View //pendapatan bersih
                        style={{
                            borderWidth: 1,
                            padding: 5,
                            borderRadius: 10,
                            backgroundColor: "white",
                            elevation: 2,

                            height: 80,
                            borderColor: "#ccc",
                        }}
                    >
                        <View>
                            <Text style={{ fontSize: 12 }}>
                                Pendapatan bersih
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                Rp0
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 12,
                                    }}
                                >
                                    0%
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 12,
                                    }}
                                >
                                    dari kemarin
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ width: 150 }}>
                    <View //pendapatan bersih
                        style={{
                            borderWidth: 1,
                            padding: 5,
                            borderRadius: 10,
                            backgroundColor: "white",
                            elevation: 2,
                            height: 80,
                            borderColor: "#ccc",
                        }}
                    >
                        <View>
                            <Text style={{ fontSize: 12 }}>
                                Pendapatan bersih
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                Rp0
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 12,
                                    }}
                                >
                                    0%
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 12,
                                    }}
                                >
                                    dari kemarin
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
            <View
                style={{
                    ...styles.row,

                    justifyContent: "space-between",
                }}
            >
                <View style={{ width: 150 }}>
                    <View //pendapatan bersih
                        style={{
                            borderWidth: 1,
                            padding: 5,
                            borderRadius: 10,
                            backgroundColor: "white",
                            elevation: 2,

                            height: 80,
                            borderColor: "#ccc",
                        }}
                    >
                        <View>
                            <Text style={{ fontSize: 12 }}>
                                Pendapatan bersih
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                Rp0
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 12,
                                    }}
                                >
                                    0%
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 12,
                                    }}
                                >
                                    dari kemarin
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ width: 150 }}>
                    <View //pendapatan bersih
                        style={{
                            borderWidth: 1,
                            padding: 5,
                            borderRadius: 10,
                            backgroundColor: "white",
                            elevation: 2,
                            height: 80,
                            borderColor: "#ccc",
                        }}
                    >
                        <View>
                            <Text style={{ fontSize: 12 }}>
                                Pendapatan bersih
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                Rp0
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 12,
                                    }}
                                >
                                    0%
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 12,
                                    }}
                                >
                                    dari kemarin
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
            <View style={{ paddingVertical: 10 }}>
                <Text style={{ fontSize: 13, ...styles.bold }}>
                    Jumlah pendapatan
                </Text>
                <Text style={{ fontSize: 10, color: "#ccc" }}>
                    Cek pendapatan toko untuk atur strategi penjualan
                </Text>
            </View>
            <View //grafik
            >
                <View
                    style={{
                        height: 400,
                        padding: 10,
                        backgroundColor: "white",
                        overflow: "hidden",
                        borderWidth: 1,
                        borderColor: "#ccc",
                        elevation: 3,
                        width: "100%",
                        borderRadius: 10,
                        marginTop: 10,
                        alignSelf: "center",
                    }}
                >
                    <ScrollView
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                    >
                        <View
                            style={{
                                width: "100%",
                                height: 100,
                                flexDirection: "row",
                                top: 15,
                            }}
                        >
                            <View //pendapatan bersih
                                style={{
                                    borderWidth: 1,
                                    padding: 5,
                                    borderRadius: 10,
                                    backgroundColor: "white",
                                    elevation: 2,
                                    width: 200,
                                    height: 80,
                                    borderColor: "#ccc",
                                }}
                            >
                                <Text style={{ fontSize: 12 }}>
                                    Pendapatan bersih
                                </Text>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 15,
                                    }}
                                >
                                    Rp0
                                </Text>
                                <View style={{ flexDirection: "row" }}>
                                    <Text
                                        style={{
                                            ...styles.bold,
                                            fontSize: 12,
                                        }}
                                    >
                                        0%
                                    </Text>
                                    <Text
                                        style={{
                                            left: 2,
                                            fontSize: 12,
                                        }}
                                    >
                                        dari kemarin
                                    </Text>
                                </View>
                            </View>
                            <View //produk dilihat
                                style={{
                                    borderWidth: 1,
                                    padding: 5,
                                    borderRadius: 10,
                                    backgroundColor: "white",
                                    elevation: 2,
                                    width: 200,
                                    height: 80,
                                    borderColor: "#ccc",
                                    marginLeft: 10,
                                }}
                            >
                                <Text>produk dilihat</Text>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 18,
                                    }}
                                >
                                    0
                                </Text>
                                <View style={{ flexDirection: "row" }}>
                                    <Text style={{ ...styles.bold }}>0%</Text>
                                    <Text style={{ left: 5 }}>
                                        dari kemarin
                                    </Text>
                                </View>
                            </View>
                            <View //produk terjual
                                style={{
                                    borderWidth: 1,
                                    padding: 5,
                                    borderRadius: 10,
                                    backgroundColor: "white",
                                    elevation: 2,
                                    width: 200,
                                    height: 80,
                                    borderColor: "#ccc",
                                    marginLeft: 10,
                                }}
                            >
                                <Text>Produk terjual</Text>
                                <Text
                                    style={{
                                        ...styles.bold,
                                        fontSize: 18,
                                    }}
                                >
                                    0
                                </Text>
                                <View style={{ flexDirection: "row" }}>
                                    <Text style={{ ...styles.bold }}>0%</Text>
                                    <Text style={{ left: 5 }}>
                                        dari kemarin
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                    <View style={{ marginBottom: 20 }}>
                        <ChartNetIncome />
                    </View>
                </View>
            </View>
        </>
    );
};

export default StoreStatistic;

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
