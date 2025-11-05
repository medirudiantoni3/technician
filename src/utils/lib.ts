import { Animated } from "react-native";
import WRENCH from "../assets/maintenance_48px.png";

export const dateFormat = (dtm: string, f: string, c = "en") => {
  // by@fa:)
  if (!dtm.includes("T")) return "";
  var fi = (e) => f.includes(e);
  var dt = dtm.split("T");
  var dy = new Date(dtm).getDay();

  type s = "Date" | "Hours" | "Minutes" | "Seconds" | "Milliseconds";
  var cdt = (s: s) => {
    var d = new Date(dtm)["get" + s]().toString();
    return d.length > 1 ? d : "0" + d;
  };

  if (fi("D") || fi("M") || fi("Y") || fi("h") || fi("m") || fi("s")) {
    var D = {
      en: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      id: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"],
    };
    var M = {
      en: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ],
      id: [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
      ],
    };

    dt[0].split("-").map((d, i) => {
      if (i == 0) f = f.replace("YYYY", d);
      else if (i == 1) {
        if (fi("MMMM")) f = f.replace("MMMM", M[c][parseInt(d) - 1]);
        else if (fi("MMM"))
          f = f.replace("MMM", M[c][parseInt(d) - 1].slice(0, 3));
        else if (fi("MM")) f = f.replace("MM", d);
      } else if (i == 2) {
        if (fi("DDDD")) f = f.replace("DDDD", D[c][dy]);
        else if (fi("DDD")) f = f.replace("DDD", D[c][dy].slice(0, 3));
        else if (fi("DD")) f = f.replace("DD", cdt("Date"));
      }
    });

    dt[1]
      .split(".")[0]
      .split(":")
      .map((d, i) => {
        if (i == 0) f = f.replace("hh", cdt("Hours"));
        else if (i == 1) f = f.replace("mm", cdt("Minutes"));
        else if (i == 2) f = f.replace("ss", cdt("Seconds"));
      });
  }
  return f;
};

export const currency = (n, f?) => {
  // by@fa:)
  if (n < 1000) return (f ? f : "") + n;
  var s = n.toString().split("");
  var fd = s.length % 3;
  for (var i = fd == 0 ? 3 : fd, c = 0; i + c < s.length; i += 3, c += 1) {
    s.splice(i + c, 0, ".");
  }
  return (f ? f : "") + s.join("");
};

export const fadeAnim = (
  anim,
  [toValue, duration, action = () => {}],
  native?
) => {
  Animated.timing(anim, {
    toValue,
    duration,
    useNativeDriver: native ? native : false,
  }).start(action);
};

export const notifImage = (image) => {
  switch (image) {
    case "service":
      return WRENCH;
    default:
      return null;
  }
};
