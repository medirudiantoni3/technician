import axios from "axios";
import { BASE_URL, API, setToken } from "../../utils";
import { Dispatch, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// model

//model otp
export interface otpModel {
  senderId: string;
  Is_Unicode: boolean;
  Is_Flash: boolean;
  Message: string;
  MobileNumbers: string;
  ApiKey: string;
  ClientId: string;
}

export interface registerTechnicianModel {
  fullName: string;
  email: string;
  mainPhone: string;
  secondPhone: string;
  city: string;
  bankDetails: object;
  step: string;
  status: string;
}

export interface checkAccountModel {
  phone: string;
}

export interface loginModel {
  phone: string;
}

export interface logoutModel {
  data: "";
}

//types

export interface GetActions {
  readonly type: "GET_OTP";
  payload: otpModel;
}
export interface SuccessTechicianActions {
  readonly type: "ON_TECHNICIAN_SUCCESS";
  payload: registerTechnicianModel;
}

export interface SuccessPrivateActions {
  readonly type: "ON_PRIVATE_SUCCESS";
  payload: registerTechnicianModel;
}

export interface SuccessCompanyActions {
  readonly type: "ON_COMPANY_SUCCESS";
  payload: registerTechnicianModel;
}

export interface AccountValid {
  readonly type: "IS_VALID";
  payload: string;
}

export interface AccountNotValid {
  readonly type: "NOT_VALID";
  payload: null;
}

export interface LoginSession {
  readonly type: "ON_LOGIN";
  payload: loginModel;
}

export interface AuthSession {
  readonly type: "ADD_TOKEN";
  payload: any;
}

export interface GetProfile {
  readonly type: "GET_PROFILE";
  payload: any;
}
export interface GetCity {
  readonly type: "GET_CITY";
  payload: any;
}
export interface LogoutSession {
  readonly type: "ON_LOGOUT";
  payload: any;
}

export interface ErrorActions {
  readonly type: "ON_ERROR";
  payload: any;
}
export interface UpdateTechnician {
  readonly type: "ON_UPDATE_TECHNICIAN";
  payload: any;
}

export interface GetBalance {
  readonly type: "GET_BALANCE";
  payload: any;
}
//end of type

export type OtpActions = GetActions | ErrorActions;

// need dispatch actions
//otp actions
export const onSendOtp = (otpmdl: otpModel) => {
  return async (dispatch: Dispatch<OtpActions>) => {
    try {
      const response = await axios.request({
        method: "GET",
        url: `${BASE_URL}SenderId=${otpmdl.senderId}&Is_Unicode=${otpmdl.Is_Unicode}&Is_Flash=${otpmdl.Is_Flash}&Message=${otpmdl.Message}&MobileNumbers=${otpmdl.MobileNumbers}&ApiKey=${otpmdl.ApiKey}&ClientId=${otpmdl.ClientId}`,
        headers: {
          "Content-type": "application/json",
          Type: "json",
        },
      });
      console.log("SMS RESPONSE", response);
      if (!response) {
        dispatch({
          type: "ON_ERROR",
          payload: "OTP Cannot Send",
        });
      } else {
        dispatch({
          type: "GET_OTP",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({
        type: "ON_ERROR",
        payload: error,
      });
    }
  };
};

//register engineer actions

export type registerTechnicianPrivateAction =
  | SuccessPrivateActions
  | ErrorActions;
export type registerTechnicianAction = SuccessPrivateActions | ErrorActions;

// need dispatch actions

export const onRegisterTechnician = (
  registerTechnician: registerTechnicianModel
) => {
  const data = JSON.stringify({
    fullName: registerTechnician.fullName,
    email: registerTechnician.email,
    mainPhone: registerTechnician.mainPhone,
    secondPhone: registerTechnician.secondPhone,
    city: registerTechnician.city,
    bankDetails: {
      bankName: null,
      accountName: null,
      accountNumber: null,
      branchName: null,
    },
    workExperience: [
      // {
      // 	companyName: null,
      // 	workStart: null,
      // 	workEnd: null,
      // 	yearExperience: null,
      // 	certificateEmployment: null,
      // },
    ],
    step: registerTechnician.step,
    status: registerTechnician.status,
  });
  console.log("DATA", data);

  return (dispatch: Dispatch<registerTechnicianAction>) => {
    API.post(`/engineer/register`, data, {
      headers: {
        "Content-type": "application/json",
      },
    })
      .then(async (response) => {
        setToken(response.data.token);
        const engineer = JSON.stringify(response.data);
        console.log("DISPATCH REGISTER", engineer);
        await AsyncStorage.setItem("engineer", engineer);

        dispatch({
          type: "ON_PRIVATE_SUCCESS",
          payload: response.data,
        });
      })
      .catch((error) => {
        console.log(error, "error");
        dispatch({
          type: "ON_ERROR",
          payload: error,
        });
      });
  };
};

//check account actions

export type checkAccountActions = AccountValid | AccountNotValid | ErrorActions;

// need dispatch actions

export const checkAccount = (checkAccount: checkAccountModel) => {
  // const [users, setUsers] = useState([]);
  const data = JSON.stringify({
    phone: `${checkAccount.phone}`,
  });
  return (dispatch: Dispatch<checkAccountActions>) => {
    API.post("/engineer/checkAccount", data, {
      headers: {
        "Content-type": "application/json",
      },
    })
      .then(async (response) => {
        // console.log("status:", response);
        if (response.data.engineer.status == null) {
          dispatch({
            type: "NOT_VALID",
            payload: response.data,
          });
        } else {
          // const engineer = JSON.stringify(response.data);
          // console.log('DISPATCH CHECKACCOUNT', engineer);
          // await AsyncStorage.setItem('engineer', engineer);
          dispatch({
            type: "IS_VALID",
            payload: response.data,
          });
        }
      })
      .catch((error) => {
        console.log(error, "errors");
        dispatch({
          type: "ON_ERROR",
          payload: error,
        });
      });
  };
};

export type loginActions = LoginSession | ErrorActions;

// need dispatch actions

export const login = (login: loginModel, navigation) => {
  const data = JSON.stringify({
    phone: login.phone,
  });
  console.log("LOGIN DISINI");
  return async (dispatch: Dispatch<loginActions>) => {
    await API.post("/engineer/login", data, {
      headers: {
        "Content-type": "application/json",
      },
    })
      .then(async (response) => {
        // header
        setToken(response.data.token);
        // local
        const engineer = JSON.stringify(response.data);
        console.log("DISPATCH LOGIN", engineer);
        await AsyncStorage.setItem("engineer", engineer);
        dispatch({
          type: "ON_LOGIN",
          payload: response.data,
        });
        navigation && navigation.push("home");
      })
      .catch((error) => {
        console.log(error, "ini error");
        dispatch({
          type: "ON_ERROR",
          payload: error,
        });
      });
  };
};

//logout
export type logoutActions = LogoutSession;
export const logout = () => {
  console.log("tes logout");
  return async (dispatch: Dispatch<logoutActions>) => {
    await AsyncStorage.removeItem("token").then((res) =>
      console.log("ini", res)
    );
    await AsyncStorage.removeItem("engineer").then((res) => console.log(res));
    dispatch({
      type: "ON_LOGOUT",
      payload: "ini logout",
    });
  };
};

//token
export type tokenActions = AuthSession | ErrorActions;

export const tokens = (token) => {
  console.log("tokenreduc", token);
  return (dispatch: Dispatch<tokenActions>) => {
    dispatch({
      type: "ADD_TOKEN",
      payload: "token",
    });
  };
};

//get profile
export type profileActions = GetProfile | ErrorActions;
export const profile = (token) => {
  return (dispatch: Dispatch<profileActions>) => {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Cache-Control": "no-cache",
      },
    };
    // console.log("dispatchtoken");
    // axios({
    //     method: "GET",
    //     url: "http://192.168.100.208:9000/api/v1/engineer/profile",
    //     headers: {
    //         Authorization: `Bearer ${token}`,
    //     },
    // })
    API.get("/engineer/profile", config)
      .then((res) => {
        console.log("responseesd", res.data);
        AsyncStorage.setItem("engineer", JSON.stringify(res.data));
        dispatch({
          type: "GET_PROFILE",
          payload: res.data,
        });
      })
      .catch((err) => {
        console.log("ini eror", err);
        dispatch({
          type: "ON_ERROR",
          payload: err,
        });
      });
  };
};

//get city
export type cityActions = GetCity | ErrorActions;
export const getAllCity = () => {
  return (dispatch: Dispatch<cityActions>) => {
    API.get("/city/list")
      .then((res) => {
        console.log("Reponse City", res.data);
        dispatch({
          type: "GET_CITY",
          payload: res.data,
        });
      })
      .catch((err) => {
        console.log("Response City Error", err);
        dispatch({
          type: "ON_ERROR",
          payload: err,
        });
      });
  };
};
export type UpdateTechnicianActions = UpdateTechnician | ErrorActions;
export const updateTechnician = (engineer: any, token) => {
  var formData = new FormData();
  const fullName = engineer
    .filter((d) => d.key == "fullName")
    .map((d) => d.value)
    .join("");

  engineer.map((d) => {
    if (d.key === "engineerImage") {
      const file = d.value;
      if (file) {
        const nameParts = file.uri.split(".");
        const fileType = nameParts[nameParts.length - 1];
        const doc: any = {
          name: fullName.split(" ").join("").toLowerCase() + `.${fileType}`,
          uri: file.uri,
          type: `application/${fileType}`,
        };
        formData.append("images", doc);
      }
    } else {
      if (typeof d.value == "object" && d.value[0]) {
        console.log("val", d);

        d.value.map((value) => {
          formData.append(d.key, JSON.stringify(value));
        });
      } else {
        formData.append(
          d.key,
          typeof d.value == "object" ? JSON.stringify(d.value) : d.value
        );
      }
    }
  });
  return (dispatch: Dispatch<UpdateTechnicianActions>) => {
    API.patch(`/engineer/update`, formData, {
      headers: {
        "Content-type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        console.log("rr", res.data);
        dispatch({
          type: "ON_UPDATE_TECHNICIAN",
          payload: res.data,
        });
      })
      .catch((err) => {
        console.log("err");
        dispatch({
          type: "ON_ERROR",
          payload: err,
        });
      });
  };
};
