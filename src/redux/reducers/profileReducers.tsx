import { profileActions } from "../actions/appsActions";

type profileState = {
    profile: string;
    error: string | undefined;
};

const initialstate = {
    profile: {} as any,
    error: undefined,
};

const profileReducer = (
    state: profileState = initialstate,
    action: profileActions
) => {
    switch (action.type) {
        case "GET_PROFILE":
            return {
                ...state,
                profile: action.payload,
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

export { profileReducer };
