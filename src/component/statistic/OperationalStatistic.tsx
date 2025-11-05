import React from "react";
import { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import ChartNetIncome from "../ChartNetIncome";

const OperationalStatistic = () => {
    const [list, setLit] = useState([1, 2, 3]);
    return (
        <>
            <View style={{ paddingVertical: 15 }}>
                <Text style={{ ...styles.bold, fontSize: 13 }}>
                    Ringkasan performa toko
                </Text>
                <Text style={{ color: "#ccc", fontSize: 11 }}>
                    Jaga performa toko untuk tingkatkan kepuasan pembeli.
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
                    <View //tingkat pembatalan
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
                                Tingkat pembatalan pesanan
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                0%
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        fontSize: 10,
                                    }}
                                >
                                    Target:
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 10,
                                        ...styles.bold,
                                    }}
                                >
                                    {"<="} 6%
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ width: 150 }}>
                    <View //kecepatan proses pesanan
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
                                Kecepatan proses pesanan
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                0 Menit
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        fontSize: 10,
                                    }}
                                >
                                    Target:
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 10,
                                        ...styles.bold,
                                    }}
                                >
                                    {"<="}5 Jam 59 Menit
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
                    <View //Tingkat Pesanan Terbalas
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
                                Tingkat pesanan terbalas
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                -
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={{ width: 150 }}>
                    <View //Kecepatan balas pesanan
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
                                Kecepatan balas pesanan
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                -
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            <View style={{ paddingVertical: 10 }}>
                <Text style={{ fontSize: 13, ...styles.bold }}>
                    Pembatalan pesanan
                </Text>
                <Text style={{ fontSize: 10, color: "#ccc" }}>
                    Evaluasi penyebab pembatalan & atur strategi untuk
                    tingkatkan pendapatan.
                </Text>
            </View>

            <View // line 3 card view
                style={{
                    ...styles.row,
                    marginBottom: 10,
                    justifyContent: "space-between",
                }}
            >
                <View style={{ width: 150 }}>
                    <View //pesanan baru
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
                            <Text style={{ fontSize: 12 }}>Pesanan baru</Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                0
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        fontSize: 11,
                                        ...styles.bold,
                                    }}
                                >
                                    0%
                                </Text>
                                <Text
                                    style={{
                                        left: 2,
                                        fontSize: 11,
                                    }}
                                >
                                    dari 7 hari lalu
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ width: 150 }}>
                    <View //pesanan dibatalkan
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
                                Pesanan dibatalkan
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                0
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        ...styles.bold,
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
                                    dari 7 hari lalu
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
            <View // line 4 card view
                style={{
                    ...styles.row,

                    justifyContent: "space-between",
                }}
            >
                <View style={{ width: 150 }}>
                    <View //Tingkat Pembatalan pesanan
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
                                Tingkat pembatalan pesanan
                            </Text>
                            <Text
                                style={{
                                    ...styles.bold,
                                    fontSize: 15,
                                }}
                            >
                                0%
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        ...styles.bold,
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
                                    dari 7 hari lalu
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View // line 4 card view
                    style={{ width: 150 }}
                >
                    <View //Nilai pembatalan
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
                                Nilai pembatalan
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
                                        fontSize: 12,
                                        ...styles.bold,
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
                                    dari 7 hari lalu
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>

            <View //card grafik
                style={{ paddingVertical: 15 }}
            >
                <View
                    style={{
                        height: 210,
                        padding: 10,
                        backgroundColor: "white",
                        overflow: "hidden",
                        borderWidth: 1,
                        borderColor: "#ccc",
                        elevation: 1,
                        width: "100%",
                        borderRadius: 10,
                        marginTop: 10,
                        alignSelf: "center",
                    }}
                >
                    <Text style={{ ...styles.bold, fontSize: 13 }}>
                        Detail pembatalan pesanan
                    </Text>
                    <View // tabel
                    >
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingVertical: 15,
                                borderBottomWidth: 1,
                                borderBottomColor: "#ccc",
                            }}
                        >
                            <Text style={{ fontSize: 12 }}>
                                Jenis Pembatalan
                            </Text>
                            <Text
                                style={{
                                    fontSize: 12,
                                    width: 65,
                                    marginLeft: 45,
                                }}
                            >
                                Jumlah di periode Ini
                            </Text>
                            <Text style={{ fontSize: 12 }}>
                                Nilai Pembatalan
                            </Text>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginVertical: 15,
                            }}
                        >
                            <View>
                                <Text style={{ marginBottom: 15 }}>
                                    Permintaan Pembeli
                                </Text>
                                <Text style={{ marginBottom: 15 }}>
                                    Ditolak seller
                                </Text>
                                <Text style={{ marginBottom: 15 }}>
                                    Dibatalkan otomatis
                                </Text>
                            </View>
                            <View style={{ marginRight: 10 }}>
                                <Text
                                    style={{ ...styles.bold, marginBottom: 15 }}
                                >
                                    0
                                </Text>
                                <Text
                                    style={{ ...styles.bold, marginBottom: 15 }}
                                >
                                    0
                                </Text>
                                <Text
                                    style={{ ...styles.bold, marginBottom: 15 }}
                                >
                                    0
                                </Text>
                            </View>
                            <View>
                                <Text style={{ marginBottom: 15 }}>Rp0</Text>
                                <Text style={{ marginBottom: 15 }}>Rp0</Text>
                                <Text style={{ marginBottom: 15 }}>Rp0</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </>
    );
};

export default OperationalStatistic;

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
