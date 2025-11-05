import {
  baseColor,
  blueBg,
  blueBorder,
  buttonColor,
  orangeBg,
  secondColor,
  thirdColor,
} from "@utils/index";
import { moderateScale } from "@utils/responsive";
import {
  ArrowRight,
  ArrowRight2,
  CardEdit,
  CardTick,
  LocationTick,
  Receive,
  RecoveryConvert,
  TickSquare,
} from "iconsax-react-nativejs";
import React from "react";
import {
  Text,
  Pressable,
  View,
  StyleSheet,
  Dimensions,
  useWindowDimensions,
} from "react-native";
let screenWidth = 0;
const Stats = ({
  navigation,
  scheduledOrder,
  onGoingOrder,
  arrivedOrder,
  onWorkingOrder,
  waitingConfirm,
  finishOrder,
  fontsLoaded,
  token,
}) => {
  const { width: screenWidth } = useWindowDimensions();
  const summary = [
    { count: scheduledOrder, label: "Diterima", status: "scheduled" },
    { count: onGoingOrder, label: "Dalam Perjalanan", status: "ongoing" },
    { count: arrivedOrder, label: "Sampai Lokasi", status: "arrived" },
    { count: onWorkingOrder, label: "Dikerjakan", status: "working" },
    {
      count: waitingConfirm,
      label: "Tunggu Konfirmasi",
      status: "end_working",
    },
    { count: finishOrder, label: "Selesai", status: "finish" },
  ];
  const screenPadding = 7;
  const itemSpacing = 10;
  const itemWidth = (screenWidth - screenPadding * 2 - itemSpacing) / 2.2;

  const styles = StyleSheet.create({
    gridRow: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: screenPadding,
      marginBottom: 15,
    },
    itemBox: {
      width: itemWidth,
      borderRadius: 10,
      padding: 14,
      borderWidth: 0.5,
      // marginHorizontal: 10,
    },
    countText: {
      fontFamily: "poppinSemiBold",
      fontSize: moderateScale(26),
      textAlign: "right",
      marginTop: 10,
    },
    labelText: {
      fontFamily: "poppinRegular",
      fontSize: moderateScale(12),
      textAlign: "center",
      marginLeft: 7,
    },
  });
  return (
    <>
      {fontsLoaded && (
        <View style={{ marginBottom: 15 }}>
          <Text
            style={{
              fontFamily: "poppinSemiBold",
              fontSize: moderateScale(18),
              width: "85%",
              marginLeft: screenPadding,
              marginBottom: 10,
            }}
          >
            Ringkasan Tiket
          </Text>

          {/* {summary
            .reduce((rows, item, index) => {
              if (index % 2 === 0) rows.push([item]);
              else rows[rows.length - 1].push(item);
              return rows;
            }, [])
            .map((row, rowIndex) => (
              <View style={styles.gridRow} key={rowIndex}>
                {row.map((item, colIndex) => (
                  <Pressable
                    key={colIndex}
                    style={styles.itemBox}
                    onPress={() =>
                      navigation.navigate("orders", {
                        status: item.status,
                        token,
                      })
                    }
                  >
                    <Text style={styles.countText}>{item.count}</Text>
                    <Text style={styles.labelText}>{item.label}</Text>
                  </Pressable>
                ))}
                {row.length < 2 && <View style={{ width: itemWidth }} />}
              </View>
            ))} */}
          <View style={styles.gridRow}>
            <Pressable
              style={[
                styles.itemBox,
                { backgroundColor: orangeBg, borderColor: buttonColor },
              ]}
              onPress={() =>
                navigation.navigate("orders", {
                  status: "scheduled",
                  token,
                })
              }
            >
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <Receive size={20} color={buttonColor} />
                <Text style={styles.labelText}>Diterima</Text>
              </View>
              <Text style={styles.countText}>{scheduledOrder}</Text>
            </Pressable>
            <Pressable
              style={[
                styles.itemBox,
                { backgroundColor: orangeBg, borderColor: buttonColor },
              ]}
              onPress={() =>
                navigation.navigate("orders", {
                  status: "ongoing",
                  token,
                })
              }
            >
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <ArrowRight size={20} color={buttonColor} />
                <Text style={styles.labelText}>Dalam Perjalanan</Text>
              </View>
              <Text style={styles.countText}>{onGoingOrder}</Text>
            </Pressable>
          </View>
          <View style={styles.gridRow}>
            <Pressable
              style={[
                styles.itemBox,
                { backgroundColor: blueBg, borderColor: blueBorder },
              ]}
              onPress={() =>
                navigation.navigate("orders", {
                  status: "arrived",
                  token,
                })
              }
            >
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <LocationTick size={20} color={blueBorder} />
                <Text style={styles.labelText}>Sampai Lokasi</Text>
              </View>
              <Text style={styles.countText}>{arrivedOrder}</Text>
            </Pressable>
            <Pressable
              style={[
                styles.itemBox,
                { backgroundColor: blueBg, borderColor: blueBorder },
              ]}
              onPress={() =>
                navigation.navigate("orders", {
                  status: "working",
                  token,
                })
              }
            >
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <RecoveryConvert size={20} color={blueBorder} />
                <Text style={styles.labelText}>Dikerjakan</Text>
              </View>
              <Text style={styles.countText}>{onWorkingOrder}</Text>
            </Pressable>
          </View>
          <View style={styles.gridRow}>
            <Pressable
              style={[
                styles.itemBox,
                { backgroundColor: blueBg, borderColor: blueBorder },
              ]}
              onPress={() =>
                navigation.navigate("orders", {
                  status: "end_working",
                  token,
                })
              }
            >
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <CardTick size={20} color={blueBorder} />
                <Text style={styles.labelText}>Tunggu Konfirmasi</Text>
              </View>
              <Text style={styles.countText}>{waitingConfirm}</Text>
            </Pressable>
            <Pressable
              style={[
                styles.itemBox,
                { backgroundColor: thirdColor, borderColor: baseColor },
              ]}
              onPress={() =>
                navigation.navigate("orders", {
                  status: "finish",
                  token,
                })
              }
            >
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <TickSquare size={20} color={baseColor} />
                <Text style={styles.labelText}>Selesai</Text>
              </View>
              <Text style={styles.countText}>{finishOrder}</Text>
            </Pressable>
          </View>
        </View>
      )}
    </>
  );
};

// const screenWidth = Dimensions.get("window").width;

export default Stats;
