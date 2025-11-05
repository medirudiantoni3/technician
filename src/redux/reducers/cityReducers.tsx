import { cityActions } from '../actions/appsActions';

type cityState = {
	city: string;
	error: string | undefined;
};

const initialstate = {
	city: {} as any,
	error: undefined,
};

const cityReducer = (state: cityState = initialstate, action: cityActions) => {
	switch (action.type) {
		case 'GET_CITY':
			return {
				...state,
				city: action.payload,
			};
		case 'ON_ERROR':
			return {
				...state,
				error: action.payload,
			};
		default:
			return state;
	}
};

export { cityReducer };
