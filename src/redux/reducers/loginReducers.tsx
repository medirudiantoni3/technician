import { loginActions, loginModel } from "../actions/appsActions";

type loginState = {
    login: loginModel;
    error: string | undefined;
};

const initialstate = {
    login: {} as loginModel,
    error: undefined,
};

const loginReducer = (
    state: loginState = initialstate,
    action: loginActions
) => {
    switch (action.type) {
        case "ON_LOGIN":
            return {
                ...state,
                login: action.payload,
            };
        case "ON_ERROR":
            return {
                ...state,
                error: action.payload,
            };
        default:
            return state;
    }
};

export { loginReducer };
