import React from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Dimensions,
    ScrollView,
} from "react-native";
import { color, width } from "styled-system";

const TYPE = ["Unit", "Pack", "Pcs"];
const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const ModalTypeProduct = ({ handleClose, setType }) => {
    const onPressType = (type) => {
        setType(type);
        handleClose();
    };

    // const type = TYPE.map((item, index) => {
    //     return (

    //     );
    // });
    return (
        <>
            <View
                style={[
                    styles.modal,
                    {
                        width: 250,
                        height: "20%",
                        position: "absolute",
                        zIndex: 1,
                        transform: [
                            {
                                translateX: WIDTH / 4,
                            },
                            {
                                translateY: HEIGHT / 2.5,
                            },
                        ],
                    },
                ]}
            >
                <View
                    style={{
                        height: "100%",
                        justifyContent: "center",
                    }}
                >
                    {TYPE.map((item, index) => (
                        <TouchableOpacity
                            style={{
                                ...styles.type,
                                borderBottomWidth:
                                    index === TYPE.length - 1 ? 0 : 1,
                                borderBottomColor: "#ccc",
                            }}
                            key={index}
                            onPress={() => onPressType(item)}
                        >
                            <Text style={{ ...styles.text, color: "#4dbe48" }}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.container} onTouchEnd={handleClose}></View>
        </>
    );
};

export { ModalTypeProduct };

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "black",
        opacity: 0.5,
    },
    modal: {
        backgroundColor: "white",
        borderRadius: 10,
    },
    type: {
        alignItems: "flex-start",
        borderBottomWidth: 1,
    },
    text: {
        fontSize: 15,
        padding: 10,
        fontWeight: "bold",
    },
});
