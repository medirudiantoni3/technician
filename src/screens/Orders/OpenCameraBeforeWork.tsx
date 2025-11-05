import React, { useState, useEffect } from "react";
import { Camera, CameraView, CameraType, CameraRatio } from "expo-camera";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Platform,
  ActivityIndicator,
  Image,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import ImageResizer from "react-native-image-resizer";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";

import { baseColor } from "../../utils";

const OpenCameraBeforeWork = ({ route, navigation }) => {
  const { screen, section, order, token } = route.params;
  const [loadedCamera, setLoadedCamera] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const [typeCamera, setTypeCamera] = useState<CameraType>("back");
  const [type, setType] = useState("back");
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImageBW, setCapturedImageBW] = useState<any>(null);
  const [capturedImageAW, setCapturedImageAW] = useState<any>(null);
  // const [capturedImage, setCapturedImageAW] = useState<any>(null);
  const [ratio, setRatio] = useState<CameraRatio>("4:3");
  const [allRatio, setAllRatio] = useState<any>([]);
  const [imagePadding, setImagePadding] = useState(0);
  const { height, width } = Dimensions.get("window");
  const screenRatio = height / width;
  const [isRatioSet, SetIsRatioSet] = useState(false);
  const [camera, setCamera] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>({});
  const [detailOrder, setDetailOrder] = useState<any>(order);

  const getTechnician = async () => {
    await AsyncStorage.getItem("engineer").then((res) => {
      if (res) {
        const t = JSON.parse(res);
        setUser(t);
      }
    });
  };
  useEffect(() => {
    getTechnician();
    async function getCameraStatus() {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    }
    getCameraStatus();
    setPreviewVisible(false);
    setCapturedImageBW(null);
    // if (section === "beforeWork") {
    //   setType(Camera.Constants.Type.back);
    // } else if (section == "afterWork") {
    //   setType(Camera.Constants.Type.back);
    // } else {
    //   console.log("gg");
    // }
  }, []);

  useEffect(() => {
    if (allRatio[0]) {
      console.log("set ratio");
      // const cam = CameraType;
      // setTypeCamera(cam[type]);
      setRatio((r) => (r == allRatio[0] ? allRatio[1] : allRatio[0]));
      // setRatio(allRatio[0]);
    }
  }, [type, allRatio]);

  const setCameraReady = async () => {
    console.log("testReady");
    if (!isRatioSet) {
      await prepareRatio();
    }
  };
  if (hasPermission === null) {
    return <View />;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }
  const prepareRatio = async () => {
    // let desiredRatio = "1:1";
    console.log("ratio set");
    if (Platform.OS === "android") {
      const ratios = await camera.getSupportedRatiosAsync();
      // let distances = {};
      // let realRatios = {};
      // let minDistance = null;

      // for (const ratio of ratios) {
      //   const parts = ratio.split(":");
      //   const realRatio = parseInt(parts[0]) / parseInt(parts[1]);
      //   realRatios[ratio] = realRatio;
      //   // const distance = screenRatio - realRatio;
      //   distances[ratio] = realRatio;
      //   if (minDistance == null) {
      //     minDistance = ratio;
      //   } else {
      //     if (realRatio >= 0 && realRatio < distances[minDistance]) {
      //       minDistance = ratio;
      //     }
      //   }
      // }
      // console.log("RATIO", ratios);
      // desiredRatio = minDistance;
      // // console.log('DESIRED', desiredRatio);
      // const remainder = Math.floor(
      //   (height - realRatios[desiredRatio] * width) / 2
      // );
      // setImagePadding(remainder);
      setAllRatio([...ratios]);
      // setRatio(ratios[0]);
      SetIsRatioSet(true);
    }
  };
  const storeData = async () => {
    console.log("sec::", section);

    const photo = await manipulateAsync(
      capturedImageBW.uri,
      [
        {
          resize: {
            width: 512,
          },
        },
      ],
      { compress: 0.6, format: SaveFormat.JPEG }
    );

    if (section == "beforeWork") {
      navigation.push(`${screen}`, {
        photoBW: photo,
        order: {
          ...detailOrder,
          photoBW: capturedImageBW.uri,
        },
        workStatus: "working",
        token,
      });
    } else {
      navigation.push(`${screen}`, {
        photoAW: photo,
        order: { ...detailOrder, photoAW: capturedImageBW.uri },
        workStatus: "working",
        token,
      });
    }

    // console.log('SAVE', save);
  };
  const takePicture = async () => {
    // console.log('Take Picture');
    // setLoading(true);
    if (hasPermission) {
      setPreviewVisible(true);
      let photoResult = await camera.takePictureAsync({
        // skipProcessing: true,
        // quality: 0,
      });

      if (photoResult.uri) {
        setLoading(false);
      }

      //   console.log("PHOTO", photo);
      setCapturedImageBW(photoResult);
      setCapturedImageAW(photoResult);
    }
  };

  const CameraPreview = ({ photo }: any) => {
    console.log("DATANYA TEK", photo);
    // console.log('PICTURE', user);
    // setLoading(false)
    return (
      <View
        style={{
          position: "absolute",
          zIndex: 1,
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
        }}
      >
        {!photo.uri && (
          <View
            style={{
              zIndex: 1,
              position: "absolute",
              width: 70,
              height: 70,
            }}
          >
            <ActivityIndicator size="large" color={baseColor} />
          </View>
        )}
        <Image
          source={{ uri: (photo && photo.uri) || null }}
          style={{
            backgroundColor: "#eee",
            width,
            height:
              (parseInt(ratio.split(":")[0]) / parseInt(ratio.split(":")[1])) *
              width,
          }}
        />
        <View
          style={[
            styles.buttonContainer,
            {
              width: "100%",
              position:
                (parseInt(ratio.split(":")[0]) /
                  parseInt(ratio.split(":")[1])) *
                  width >
                height - 100
                  ? "absolute"
                  : "relative",
              bottom: 0,
              opacity:
                (parseInt(ratio.split(":")[0]) /
                  parseInt(ratio.split(":")[1])) *
                  width >
                height - 100
                  ? 0.8
                  : 1,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              storeData();
            }}
          >
            <Icon name="check-circle" size={35} color="#fff"></Icon>
            <Text style={{ color: "#fff" }}>Gunakan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}></TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setPreviewVisible(false);
              setCapturedImageBW(null);
            }}
          >
            <Icon name="redo" size={35} color="#fff"></Icon>
            <Text style={{ color: "#fff" }}>Ulangi</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  console.log("test");

  return (
    <View style={styles.container}>
      <>
        {previewVisible && <CameraPreview photo={capturedImageBW || {}} />}
        <CameraView
          style={[
            styles.camera,
            {
              // marginTop: imagePadding,
              // marginBottom: imagePadding,
              width,
              height:
                (parseInt(ratio.split(":")[0]) /
                  parseInt(ratio.split(":")[1])) *
                width,
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
          // {screen === "profilePicture" ? :}
          // autoFocus={true}
          // focusDepth={1}
          facing={typeCamera}
          ratio={ratio}
          ref={(ref) => {
            setCamera(ref);
          }}
          onCameraReady={setCameraReady}
        />
        <View
          style={[
            styles.buttonContainer,
            {
              position:
                (parseInt(ratio.split(":")[0]) /
                  parseInt(ratio.split(":")[1])) *
                  width >
                height - 100
                  ? "absolute"
                  : "relative",
              width: "100%",
              bottom: 0,
              opacity: 0.8,
            },
          ]}
        >
          <TouchableOpacity
            //   style={styles.button}
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Icon name="times" size={35} color="#fff"></Icon>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={takePicture}>
            <Icon name="camera" size={35} color="#fff"></Icon>
            {loading && (
              <View style={{ position: "absolute" }}>
                <ActivityIndicator size="large" color={baseColor} />
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setType(type === "front" ? "back" : "front");
            }}
          >
            <Icon name="sync" size={35} color="#fff"></Icon>
          </TouchableOpacity>
        </View>
      </>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#000",
  },
  camera: {
    // flex: 1,
    // backgroundColor: "yellow",
  },
  buttonContainer: {
    // flex: 1,
    backgroundColor: "#555",
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 20,

    justifyContent: "space-between",
  },
  button: {
    alignSelf: "flex-end",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    color: "white",
  },
});
export default OpenCameraBeforeWork;
