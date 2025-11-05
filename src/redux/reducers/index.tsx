import { combineReducers } from "redux";
import { OtpReducer } from "./otpReducers";
import { registerTechnicianReducer } from "./registerTechnicianReducer";
import { checkAccountReducer } from "./checkAccountReducers";
import { tokenReducer } from "./tokenReducer";
import { loginReducer } from "./loginReducers";
import { logoutReducer } from "./logoutReducers";
import { persistReducer } from "redux-persist";
import { productReducer } from "./addProductReducers";
import { profileReducer } from "./profileReducers";
// import storage from "redux-persist/lib/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

const persistConfig = {
    key: "root",
    storage: AsyncStorage,
    whitelist: ["token"],
};

// console.log(async (token) => {
//     await persistConfig.storage.setItem("root", token);
//     await persistConfig.storage
//         .getItem("root")
//         .then((res) => {
//             console.log("ini response", res);
//         })
//         .catch((err) => {
//             console.log(err);
//         });
// });

const rootReducer = combineReducers({
    otpReducer: OtpReducer,
    registerTechnicianReducer: registerTechnicianReducer,
    checkAccountReducer: checkAccountReducer,
    loginReducer: loginReducer,
    logoutReducer: logoutReducer,
    tokenReducer: tokenReducer,
    productReducer: productReducer,
    profileReducer: profileReducer,
    //untuk reducer lainnya bisa ditambahkan dibawah
});

export type ApplicationState = ReturnType<typeof rootReducer>;

// export { rootReducer };
export default persistReducer(persistConfig, rootReducer);
