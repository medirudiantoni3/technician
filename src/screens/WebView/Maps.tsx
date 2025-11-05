import React from "react";
import { WebView } from "react-native-webview";

// import { useState } from "hoist-non-react-statics/node_modules/@types/react";
// import star from "../assets/star.png";

const Maps = () => {
    return <WebView source={{ uri: "https://www.google.com/maps" }} />;
};

export default Maps;
