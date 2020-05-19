export const LOADING_DATA = 'loading/LOADING_DATA';
export const FBA_PROFILE_LOADING = 'loading/FBA_PROFILE_LOADING';
export const FBA_PROFILE_ACTIVE_LOADING = 'loading/FBA_PROFILE_ACTIVE_LOADING';
export const OTP_BUTTON_LOADING = 'loading/OTP_BUTTON_LOADING';
export const LOGIN_LODING = 'loading/LOGIN_LODING';
export const FORGET_PASSWORD_LOGDING = 'loading/FORGET_PASSWORD_LOGDING';

const initialState = {
    isLoading: true,
    fbaProfileLoader: true,
    fbaProfileActiveLoader: false,
    OtpButtonLoader: false,
    loginLoading: false,
    forgetPasswordLoading: false,
};

export default (state = initialState, action) => {
    switch (action.type) {
        case LOGIN_LODING:
            return {
                ...state,
                loginLoading: action.payload
            };
        case FORGET_PASSWORD_LOGDING:
            return {
                ...state,
                forgetPasswordLoading: action.payload
            };
        case LOADING_DATA:
            return {
                ...state,
                isLoading: action.payload
            };
        case FBA_PROFILE_LOADING:
            return {
                ...state,
                fbaProfileLoader: action.payload
            };
        case FBA_PROFILE_ACTIVE_LOADING:
            return {
                ...state,
                fbaProfileActiveLoader: action.payload
            };
        case OTP_BUTTON_LOADING:
            return {
                ...state,
                OtpButtonLoader: action.payload
            };

        default:
            return state;
    }
};

export const LoadingData = (dispatch, isLoading) => {
    dispatch({
        type: LOADING_DATA,
        payload: isLoading
    });
}


export const FbaProfileLoader = (dispatch, loadingCase) => {
    dispatch({
        type: FBA_PROFILE_LOADING,
        payload: loadingCase
    });
}

export const FbaProfileLoaderActive = (dispatch, loadingCase) => {
    dispatch({
        type: FBA_PROFILE_ACTIVE_LOADING,
        payload: loadingCase
    });
}


export const OtpButtonLoader = (dispatch, loadingCase) => {
    dispatch({
        type: OTP_BUTTON_LOADING,
        payload: loadingCase
    });
}

export const LoginLoading = (dispatch, loadingCase) => {
    dispatch({
        type: LOGIN_LODING,
        payload: loadingCase
    });

}
export const ForgetPasswordLoading = (dispatch, loadingCase) => {
    dispatch({
        type: FORGET_PASSWORD_LOGDING,
        payload: loadingCase
    });
}
