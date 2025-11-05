// // Learn more https://docs.expo.io/guides/customizing-metro
// const { getDefaultConfig } = require('expo/metro-config');

// module.exports = getDefaultConfig(__dirname);
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Gunakan transformer khusus untuk SVG
config.transformer.babelTransformerPath = require.resolve(
  "react-native-svg-transformer"
);

// Hapus ekstensi 'svg' dari daftar asset (supaya tidak dianggap gambar biasa)
config.resolver.assetExts = config.resolver.assetExts.filter(
  (ext) => ext !== "svg"
);

// Tambahkan svg ke daftar source yang dikenali
config.resolver.sourceExts.push("svg");

module.exports = config;
