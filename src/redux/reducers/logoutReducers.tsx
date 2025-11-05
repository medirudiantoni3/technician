import { logoutActions, logoutModel } from "../actions/appsActions";

type logoutState = {
    logout: logoutModel;
    error: string | undefined;
};

const initialstate = {
    logout: {} as logoutModel,
    error: undefined,
};

const logoutReducer = (
    state: logoutState = initialstate,
    action: logoutActions
) => {
    switch (action.type) {
        case "ON_LOGOUT":
            return {
                ...state,
                logout: action.payload,
            };

        default:
            return state;
    }
};

export { logoutReducer };
