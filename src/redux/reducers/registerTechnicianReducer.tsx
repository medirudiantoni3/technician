import {
	registerTechnicianAction,
	registerTechnicianModel,
} from '../actions/appsActions';

type registerTechnicianState = {
	registerP: registerTechnicianModel;
	error: string | undefined;
};

const initialstate = {
	registerP: {} as registerTechnicianModel,
	error: undefined,
};

const registerTechnicianReducer = (
	state: registerTechnicianState = initialstate,
	action: registerTechnicianAction
) => {
	// console.log('STATE', state);
	switch (action.type) {
		case 'ON_TECHNICIAN_SUCCESS':
			return {
				...state,
				registerP: action.payload,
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

export { registerTechnicianReducer };
