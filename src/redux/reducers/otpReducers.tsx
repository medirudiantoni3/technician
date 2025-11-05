import { OtpActions, otpModel } from '../actions/appsActions';

type otpState = {
	otp: otpModel;
	error: string | undefined;
};

const initialstate = {
	otp: {} as otpModel,
	error: undefined,
};

const OtpReducer = (state: otpState = initialstate, action: OtpActions) => {
	switch (action.type) {
		case 'GET_OTP':
			return {
				...state,
				otp: action.payload,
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

export { OtpReducer };
