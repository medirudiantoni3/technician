import { useFonts } from "expo-font";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
const Timer = (props: any) => {
    const { duration, size, color, onEnd, styles } = props;

    const [time, setTime] = useState(null);

    const hours = () => ~~(time / 60 / 60);
    const minutes = () => ~~((time / 60) % 60);
    const seconds = () => ~~(time % 60);

    const format = (n) => (n > 9 ? n : `0${n}`);

    useEffect(() => {
        // console.log(time);

        if (time) {
            const interval = setInterval(() => {
                setTime((t) => t - 1);
            }, 980);

            return () => {
                clearInterval(interval);
            };
        } else if (time == 0) {
            onEnd();
        }
    }, [time]);

    useEffect(() => {
        if (duration) {
            setTime(duration);
        }
    }, [duration]);

    //   console.log("timerduration", duration);
    const [fontsLoaded] = useFonts({
        poppinBold: require("../../assets/poppins/Poppins-Bold.ttf"),
        poppinRegular: require("../../assets/poppins/Poppins-Regular.ttf"),
        poppinSemiBold: require("../../assets/poppins/Poppins-SemiBold.ttf"),
        poppinLight: require("../../assets/poppins/Poppins-Light.ttf"),
    });
    return (
        <>
            {fontsLoaded && (
                <View
                    style={{
                        ...styles,
                        flexDirection: "row",
                        marginVertical: 5,
                    }}
                >
                    {hours() > 0 && (
                        <Text
                            style={{
                                fontFamily: "poppinBold",
                                fontSize: size,
                                color,
                            }}
                        >
                            {format(hours())} :{" "}
                        </Text>
                    )}
                    {/* {minutes() > 0 && ( */}
                    <Text
                        style={{
                            fontFamily: "poppinBold",
                            fontSize: size,
                            color,
                        }}
                    >
                        {format(minutes())} :{" "}
                    </Text>
                    {/* )} */}
                    <Text
                        style={{
                            fontFamily: "poppinBold",
                            fontSize: size,
                            color,
                        }}
                    >
                        {format(seconds())}
                    </Text>
                </View>
            )}
        </>
    );
};

export default Timer;
