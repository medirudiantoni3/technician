import {
  View,
  Text,
  Dimensions,
  Pressable,
  ScrollView,
  FlatList,
} from "react-native";
import Moment from "moment";
import {
  buttonColor,
  grey,
  orangeBg,
  secondColor,
  textColor,
  thirdColor,
} from "@utils/index";

const LatestOrders = ({ navigation, tickets, token }) => {
  const renderItem = ({ item, index }) => {
    return (
      <Pressable
        style={{
          minWidth: Dimensions.get("window").width / 4,
          minHeight: 0,
          margin: 5,
          borderWidth: 0.3,
          borderColor: "#999",
          backgroundColor: "#fff",
          borderRadius: 15,
          zIndex: 10,
          width: 300,
          padding: 5,
        }}
        key={index}
        onPress={() => {
          navigation.navigate("detailOrder", {
            order: item,
            token: token,
          });
        }}
      >
        <View
          style={{
            margin: 10,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View
            style={{
              padding: 7,
              backgroundColor: item.status == "finish" ? thirdColor : orangeBg,
              borderColor: item.status == "finish" ? secondColor : buttonColor,
              borderWidth: 0.5,
              borderRadius: 10,
            }}
          >
            <Text>{item.status}</Text>
          </View>
          <Text>{Moment(item.created_at).format("LLL")}</Text>
        </View>
        <View style={{ margin: 10 }}>
          <Text style={{ fontWeight: "700" }}>{item.customer.fullName}</Text>
          <Text style={{ color: grey }}>Kendala</Text>
          <Text style={{ fontWeight: "700" }}>{item.problemType}</Text>
          <Text style={{ color: textColor }}>{item.description}</Text>
        </View>
      </Pressable>
    );
  };
  return (
    <View style={{ margin: 5 }}>
      <Text style={{ fontWeight: "bold" }}>5 Pekerjaan Terahirmu</Text>
      <ScrollView // Banner
        horizontal={false}
        showsHorizontalScrollIndicator={false}
      >
        <View // Banner
          style={{
            marginTop: 10,
          }}
        >
          <FlatList
            horizontal
            data={tickets}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default LatestOrders;
