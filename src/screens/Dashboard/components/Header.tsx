import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import { Notification } from "iconsax-react-nativejs";
import Logo from "@assets/svg/logo_white.svg";

import logo from "@assets/icons/logo_white_100px.png";
import notif from "@assets/icons/notif_100px.png";
import { baseColor, textColor, unreadColor } from "@utils/index";
import { moderateScale } from "@utils/responsive";

const Header = ({ engineer, navigation, notifications, token }) => {
  const unread: any = notifications.filter((notif) => notif.opened == false);
  return (
    <View
      style={{
        padding: 10,
        flexDirection: "row",
        backgroundColor: baseColor,
        marginBottom: 10,
        height: 80,
        justifyContent: "space-between",
      }}
    >
      <View>
        <Logo style={{ width: 152, height: 35, left: 10 }} />

        <Text style={{ color: "#fff", left: 10, fontSize: 12 }}>
          Selamat Bekerja,{" "}
          <Text style={{ fontWeight: "700" }}>{engineer.fullName ?? ""}</Text>
        </Text>
      </View>
      {unread.length > 0 && (
        <View
          style={{
            backgroundColor: unreadColor,
            width: 25,
            height: 25,
            borderRadius: 25,
            zIndex: 25,
            right: 12,
            marginTop: 10,
            position: "absolute",
            alignContent: "center",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff" }}>{unread.length}</Text>
        </View>
      )}
      <View
        style={{
          right: 10,
          position: "absolute",
          margin: 10,
          alignSelf: "center",
        }}
      >
        <Pressable
          style={{
            backgroundColor: textColor,
            width: 40,
            height: 40,
            borderRadius: 15,
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={() =>
            navigation.navigate("listNotification", {
              token: token,
              notifications: notifications && notifications,
            })
          }
        >
          <Notification size={25} color="white" variant="Bold" />
        </Pressable>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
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

  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
  rowDashboard: {
    width: Dimensions.get("window").width / 4.4,
    marginRight: 15,
    alignItems: "center",
    height: 60,
    backgroundColor: baseColor,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 10,
    padding: 5,
    borderWidth: 1,
    borderBottomWidth: 3,
    elevation: 2,
  },
  textSmall: {
    fontSize: moderateScale(10),
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "100%",
  },
});
export default Header;
