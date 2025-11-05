import { scale, verticalScale, moderateScale } from "./responsive";

export const responsiveBox = ({
  width = 95,
  height = 120,
  radius = 15,
  padding = 10,
  elevation = 3,
  backgroundColor = "#fff",
}: {
  width?: number;
  height?: number;
  radius?: number;
  padding?: number;
  elevation?: number;
  backgroundColor?: string;
}) => ({
  width: scale(width),
  height: verticalScale(height),
  borderRadius: scale(radius),
  backgroundColor,
  padding: scale(padding),
  elevation,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  justifyContent: "center",
  alignItems: "center",
});

export const responsiveCircleBox = ({
  size = 60,
  backgroundColor = "#fff",
}: {
  size?: number;
  backgroundColor?: string;
}) => ({
  width: scale(size),
  height: scale(size),
  borderRadius: scale(size) / 2,
  backgroundColor,
  justifyContent: "center",
  alignItems: "center",
});
