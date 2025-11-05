import { tokenActions } from "../actions/appsActions";

type tokenState = {
    token: string;
    isLoading: boolean;
    error: any;
};
const initialstate = {
    token: "",
    isLoading: true,
    error: null,
};

export const tokenReducer = (
    state: tokenState = initialstate,
    action: tokenActions
) => {
    switch (action.type) {
        case "ADD_TOKEN":
            console.log("addtoken");
            console.log(action.payload);
            return {
                ...state,
                isLoading: false,
                error: null,
                token: action.payload,
            };

        case "ON_ERROR":
            return {
                ...state,
                isLoading: false,
                error: action.payload,
            };

        default:
            return state;
    }
};
