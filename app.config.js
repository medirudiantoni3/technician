export default {
  expo: {
    name: "Service Hub Technician",
    slug: "servicehub-engineer",
    version: "1.0.2",
    owner: "servicehub",
    updates: {
      fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ["**/*"],
    web: {
      favicon: "./src/assets/icons/technician.png",
    },
    android: {
      versionCode: 102,
      package: "id.servicehub.engineer",
      permissions: ["INTERNET", "CAMERA"],
      blockedPermissions: [
        "android.permission.READ_EXTERNAL_STORAGE",
        "android.permission.WRITE_EXTERNAL_STORAGE",
        "android.permission.READ_MEDIA_IMAGES",
        "android.permission.READ_MEDIA_VIDEO",
      ],
    },
    extra: {
      eas: {
        projectId: "b74d0775-6b8f-4d3a-8898-cfbff55c8d04",
      },
    },
    _internal: {
      isDebug: true,
    },
  },
};
