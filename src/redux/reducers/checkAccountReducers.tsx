import { checkAccountActions, checkAccountModel } from '../actions/appsActions';

type checkAccountState = {
	check: checkAccountModel;
	error: string | undefined;
};

const initialstate = {
	check: {} as checkAccountModel,
	error: undefined,
};

const checkAccountReducer = (
	state: checkAccountState = initialstate,
	action: checkAccountActions
) => {
	switch (action.type) {
		case 'IS_VALID':
			return {
				...state,
				check: action.payload,
			};
		case 'NOT_VALID': {
			return {
				...state,
				check: action.payload,
			};
		}
		case 'ON_ERROR':
			return {
				...state,
				error: action.payload,
			};
		default:
			return state;
	}
};

export { checkAccountReducer };
