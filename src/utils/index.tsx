import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export const baseColor = "#00A651";
export const secondColor = "#009066";
export const thirdColor = "#EEFFF6";
export const buttonColor = "#eb8532ff";
export const waColor = "#25d366";
export const grey = "#999";
export const greyLight = "#faf9f9ff";
export const textColor = "#224D49";
export const unreadColor = "#ED1C24";
export const orangeBg = "#FFF7E8";
export const blueBg = "#E8F6FF";
export const blueBorder = "#148FFA";

export const getSettings = async () => {
  const get: any = await API.get("/admin/get-settings/general");
  // console.log("SETTINGS", get.data.settings);
  return get.data.settings;
};
export const BASE_URL = process.env.EXPO_PUBLIC_BACKEND_API;
export const dev = process.env.EXPO_PUBLIC_DEVELOPMENT;
export const envi = process.env.EXPO_PUBLIC_ENVIRONMENT;
export const HOST_NAME = dev == "true" ? "http://10.71.171.52:9000" : BASE_URL;
export const API = axios.create({
  baseURL: HOST_NAME + "/api/v1",
});
export const STORAGE_URL = HOST_NAME + "/data";
export const IMAGE_API = `${STORAGE_URL}/images`;
export const setToken = (token) => {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
};
export const authCheck = async (phone: any) => {
  return await API.post(`/engineer/checkAccount`, phone, {
    headers: {
      "Content-type": "application/json",
    },
  });
};
export const mailCheck = async (mail: any) => {
  console.log("EMAIL ADDRESS:", mail);
  return await API.post(`/engineer/mailCheck`, mail, {
    headers: {
      "Content-type": "application/json",
    },
  });
};
export const config = (token: any) => ({
  headers: {
    Authorization: "Bearer " + token,
    "Content-type": "application/json",
  },
});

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

export const Now = async () => {
  const date: any = (await API.get("/customer/date")).data?.date;
  return date || "";
};

export interface Auth {
  username?: string;
  password?: string;
}

export const APIConfig = async (type = "application/json", auth?: Auth) => {
  return {
    auth: auth
      ? {
          username: auth.username || undefined,
          password: auth.password || undefined,
        }
      : undefined,
    headers: {
      "Content-type": type,
      Authorization: `Bearer ${
        JSON.parse(await AsyncStorage.getItem("engineer")).token
      }`,
    },
  };
};
