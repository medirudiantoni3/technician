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
    Pressable,
    ActivityIndicator,
} from "react-native";
import { borderWidth, flexDirection, justifyContent } from "styled-system";
import Icon from "react-native-vector-icons/FontAwesome5";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    getPartner,
    updatePartner,
} from "../../controllers/TechnicianController";
import { API, IMAGE_API, authCheck, baseColor } from "../../utils";

// import star from "../assets/star.png";
const wait = (timeout) => {
    return new Promise((resolve) => setTimeout(resolve, timeout));
};
const DetailPartner = ({ route, navigation }) => {
    const { partner, token } = route.params;

    const onAccept = (type) => {
        console.log("TYPE", type);
        const data = partner._id;
        updatePartner({ token, data, type }).then((res) => {
            console.log("UPDATE PARTNER", res.data);
            // if(res.data)
            navigation.push("partner");
        });
    };

    return (
        <ScrollView>
            <View style={styles.container}>
                <View
                    style={{
                        alignItems: "center",
                        borderColor: "#ccc",
                        borderWidth: 1,
                        borderRadius: 20,
                        padding: 20,
                    }}
                >
                    <Image
                        source={{ uri: `${IMAGE_API}/${partner.partnerImage}` }}
                        style={{
                            width: 140,
                            height: 140,
                            borderRadius: 140,
                            borderWidth: 2,
                            borderColor: baseColor,
                        }}
                    />

                    <Text style={{ fontSize: 26, marginTop: 20 }}>
                        {partner.storeName}
                    </Text>
                    <Text style={{ textAlign: "center", marginBottom: 20 }}>
                        {partner.addressStore.term}
                    </Text>
                    <Text>Nama Pemilik: {partner.fullName}</Text>
                    <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                        Telephone: +{partner.phone}
                    </Text>
                    <View style={{ flexDirection: "row", marginTop: 30 }}>
                        <Pressable
                            style={{
                                width: "40%",
                                backgroundColor: baseColor,
                                padding: 10,
                                borderRadius: 10,
                                elevation: 3,
                            }}
                            onPress={() => onAccept({ type: "accept" })}
                        >
                            <Text
                                style={{ color: "#fff", textAlign: "center" }}
                            >
                                Terima
                            </Text>
                        </Pressable>
                        <View style={{ width: "20%" }}></View>
                        <Pressable
                            style={{
                                width: "40%",
                                backgroundColor: "#ccc",
                                padding: 10,
                                borderRadius: 10,
                                elevation: 3,
                            }}
                            onPress={() => onAccept({ type: "deny" })}
                        >
                            <Text style={{ textAlign: "center" }}>Tolak</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

export default DetailPartner;

const styles = StyleSheet.create({
    container: {
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: 20,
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
    bold: {
        fontWeight: "bold",
    },
    tab: {
        width: Dimensions.get("window").width / 2.22,
        alignItems: "center",
        borderWidth: 0.3,
        borderColor: baseColor,
        padding: 10,
        borderRadius: 5,
        margin: 5,
    },
    tabActive: {
        width: Dimensions.get("window").width / 2.22,
        alignItems: "center",
        borderWidth: 0.3,
        backgroundColor: baseColor,
        padding: 10,
        color: "#fff",
        borderRadius: 5,
        margin: 5,
    },
});
