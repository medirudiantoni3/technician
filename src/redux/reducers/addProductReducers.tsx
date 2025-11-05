import { productActions, productModel } from "../actions/appsActions";

type productState = {
    product: productModel;
    error: string | undefined;
};

const initialstate = {
    product: {} as productModel,
    error: undefined,
};

const productReducer = (
    state: productState = initialstate,
    action: productActions
) => {
    switch (action.type) {
        case "ADD_PRODUCT":
            return {
                ...state,
                product: action.payload,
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

export { productReducer };
