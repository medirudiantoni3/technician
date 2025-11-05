import React, { useState } from "react";
import { StyleSheet, View, Dimensions } from "react-native";
import { PieChart } from "react-native-chart-kit";

// const screenWidth = Dimensions.get('window').width
const BuyerChartStatistic = () => {
    const chartConfig = {
        backgroundGradientFrom: "#1E2923",
        backgroundGradientFromOpacity: 0,
        backgroundGradientTo: "#08130D",
        backgroundGradientToOpacity: 0.5,
        color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
        strokeWidth: 2, // optional, default 3
        barPercentage: 0.5,
        useShadowColorFromDataset: false, // optional
    };
    const screenWidth = Dimensions.get("window").width;
    const data = [
        {
            name: "Tidak disebutkan",
            population: 10,
            color: "rgba(131, 167, 234, 1)",
            legendFontColor: "#7F7F7F",
            legendFontSize: 10,
        },
        {
            name: "Laki-laki",
            population: 220,
            color: "#ccc",
            legendFontColor: "#7F7F7F",
            legendFontSize: 10,
        },
        {
            name: "Perempuan",
            population: 20,
            color: "red",
            legendFontColor: "#7F7F7F",
            legendFontSize: 10,
        },
    ];
    return (
        <>
            <View style={styles.container}>
                <View
                    style={{
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <PieChart
                        data={data}
                        width={screenWidth}
                        height={150}
                        chartConfig={chartConfig}
                        accessor={"population"}
                        backgroundColor={"transparent"}
                        paddingLeft={"1"}
                        absolute
                    />
                </View>
            </View>
        </>
    );
};

export default BuyerChartStatistic;

const styles = StyleSheet.create({
    container: {
        flexDirection: "column",
        width: "100%",
        paddingHorizontal: 20,
    },
    row: {
        flexDirection: "row",
    },
    center: {
        alignItems: "center",
        justifyContent: "center",
    },
});
