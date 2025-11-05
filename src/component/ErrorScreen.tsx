import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Button,
  Dimensions,
} from "react-native";
import errorIcon from "../assets/images/sad_mascot.png";
import { moderateScale } from "@utils/responsive";

const { width } = Dimensions.get("window");

interface Props {
  onReload: () => void;
  title?: string;
  subtitle?: string;
  imageSource?: any;
}

const ErrorScreen: React.FC<Props> = ({
  onReload,
  title = "Oops! Sepertinya ada kesalahan",
  subtitle = "Kami akan menanganinya segera",
  imageSource = errorIcon, // ganti dengan gambar lokal kamu
}) => {
  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Coba Lagi" onPress={onReload} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  image: {
    width: width * 0.6,
    height: width * 0.6,
    marginBottom: 24,
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    color: "#333",
  },
  subtitle: {
    fontSize: moderateScale(16),
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  buttonContainer: {
    width: "60%",
  },
});

export default ErrorScreen;
