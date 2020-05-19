import { AccountApi } from '../services';
import { LoadingData, FbaProfileLoader, FbaProfileLoaderActive, OtpButtonLoader, ForgetPasswordLoading, LoginLoading, FORGET_PASSWORD_LOGDING } from './module.loading';
import { AppError } from '../app/admin/component/appError'
import dashboard from '../app/admin/account/user/component/dashboard/dashboard';

export const AUTH_ACCEPTED = 'auth/AUTH_ACCEPTED';
export const AUTH_LOGIN = 'auth/LOGIN';
export const AUTH_LOGOUT = 'auth/AUTH_LOGOUT';
export const AUTH_ERROR = 'auth/AUTH_ERROR';
export const OTP_ERROR = 'auth/OTP_ERROR';
export const AUTH_OTP_SUCCESS = 'auth/OTP_SUCCESS';
export const AUTH_USER_VERIFY = 'auth/USER_VERIFY';
export const AUTH_FORGET_PASSWORD = 'auth/FORGET_PASSWORD';

export const FBA_ACTIVE_STATUS = 'fba/FBA_ACTIVE_STATUS';
export const FBA_DETAIL = 'fba/FBA_DETAIL';
export const FBA_SUBMIT = 'fba/FBA_SUBMIT';
export const DASHBOARD = 'fba/DASHBOARD';

const initialState = {
  user: undefined,
  error: null,
  token: null,
  otpSuccess: true,
  fbaProfileDetail: '',
  fbaDetail: '',
  userVerify: false,
  postSubmitResponse: false,
  otpError: '',
  forgetPasswordState: null,
  dashboard: null,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case DASHBOARD:
      return {
        ...state,
        error: '',
        dashboard: action.payload
      };
    case FBA_SUBMIT:
      return {
        ...state,
        error: '',
        postSubmitResponse: true
      };

    case AUTH_USER_VERIFY:
      return {
        ...state,
        error: '',
        userVerify: action.payload
      };
    case AUTH_OTP_SUCCESS:
      return {
        ...state,
        error: '',
        otpSuccess: action.payload.success
      };
    case AUTH_LOGIN:
      return {
        ...state,
        error: '',
        user: action.payload
      };

    case AUTH_FORGET_PASSWORD:
      return {
        ...state,
        forgetPasswordState: null,
        forgetPasswordState: action.payload
      };

    case AUTH_ACCEPTED:
      return {
        ...state,
        error: '',
        token: action.payload.token,
        user: action.payload.user
      };
    case AUTH_LOGOUT:
      return {
        ...state,
        error: '',
        user: undefined
      };

    case AUTH_ERROR:
      return {
        ...state,
        error: '',
        error: action.payload.error
      };
    case OTP_ERROR:
      return {
        ...state,
        otpError: '',
        otpError: action.payload.error
      };

    case FBA_ACTIVE_STATUS:
      return {
        ...state,
        error: '',
        fbaProfileDetail: action.payload.fbaProfile
      };

    case FBA_DETAIL:
      return {
        ...state,
        error: '',
        fbaDetail: action.payload.fbaDetail
      };

    default:
      return state;
  }
};

export const login = (params, cb) => {
  return dispatch => {
    LoginLoading(dispatch, true);
    AccountApi.login(params)
      .then(result => {
        if (result.status === 200) {
          AccountApi.setToken(result.data.token);
          LoginLoading(dispatch, false);
          dispatch({
            type: AUTH_ACCEPTED,
            payload: {
              token: result.data.token,
              user: result.data.jwtUserDetails
            }
          });
          cb(result.data)
        } else {
          LoginLoading(dispatch, false);
          dispatch({
            type: AUTH_ERROR,
            payload: { 'error': AppError[result.data] }
          });
        }

      })
      .catch(e => {
        LoginLoading(dispatch, false);
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
      })
  }
};

export const forgetPassword = (params) => {
  return dispatch => {
    ForgetPasswordLoading(dispatch, true);
    AccountApi.forgetPassword(params)
      .then(result => {
        dispatch({
          type: AUTH_FORGET_PASSWORD,
          payload: result.data
        })
        ForgetPasswordLoading(dispatch, false);
      })
      .catch(error => {
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
        ForgetPasswordLoading(dispatch, false);
      })
  }
}

export const otpVerification = (params) => {
  return dispatch => {
    OtpButtonLoader(dispatch, true);
    AccountApi.otpVerify(params)
      .then(result => {
        if (result.status === 200) {
          dispatch({
            type: AUTH_OTP_SUCCESS,
            payload: { 'success': false }
          });
          OtpButtonLoader(dispatch, false);
        } else if (result.status === 201) {
          dispatch({
            type: OTP_ERROR,
            payload: { 'error': AppError['OTP_EXPIRED'] }
          });
          OtpButtonLoader(dispatch, false);
        }
      })
      .catch(() => {
        dispatch({
          type: OTP_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
        OtpButtonLoader(dispatch, false);
      })
  }
};




export const authorize = (token) => {
  return dispatch => {
    if (token !== undefined) {
      LoadingData(dispatch, true);
      AccountApi.profile()
        .then(result => {
          try {
            dispatch({
              type: AUTH_ACCEPTED,
              payload: {
                token: result.data.token,
                user: result.data.jwtUserDetails
              }
            })
            LoadingData(dispatch, false);
          } catch (e) {
            console.log('error' + e);
            LoadingData(dispatch, false);
          }

        })
        .catch(() => {
          LoadingData(dispatch, false);
        });
    }
  }
}

export const logout = () => {
  return dispatch => {
    AccountApi.logout()
    dispatch({
      type: AUTH_LOGOUT
    })
  }
}

export const getfbaProfile = () => {
  return dispatch => {
    FbaProfileLoader(dispatch, true)
    AccountApi.getfbaProfile()
      .then(result => {
        dispatch({
          type: FBA_ACTIVE_STATUS,
          payload: result.data
        })
        FbaProfileLoader(dispatch, false)
      })
      .catch(error => {
        console.log(error)
        FbaProfileLoader(dispatch, false)
      })

  }
}

export const fbaProfile = (params) => {
  return dispatch => {
    FbaProfileLoaderActive(dispatch, true);
    AccountApi.fbaProfile(params)
      .then(result => {
        dispatch({
          type: FBA_ACTIVE_STATUS,
          payload: result.data
        })
        FbaProfileLoaderActive(dispatch, false);
      })
      .catch(error => {
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        }); FbaProfileLoaderActive(dispatch, false);
      })
  }
}

export const getfbaDetail = (params) => {
  return dispatch => {
    AccountApi.fbaProfile(params)
      .then(result => {
        dispatch({
          type: FBA_DETAIL,
          payload: result.data
        })
      })
      .catch(error => {
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
      })
  }
}

export const postUserVerify = (params, cb) => {
  return dispatch => {
    OtpButtonLoader(dispatch, true);
    AccountApi.userVerify(params)
      .then(result => {
        if (result.status === 200) {
          dispatch({
            type: AUTH_USER_VERIFY,
            payload: result.data
          })
          OtpButtonLoader(dispatch, false);
        }
        if (result.status === 201) {
          dispatch({
            type: AUTH_ERROR,
            payload: { 'error': result.data.error }
          });
          OtpButtonLoader(dispatch, false);
        }
      })
      .catch(() => {
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
        OtpButtonLoader(dispatch, false);
      })
  }
}

export const postFba = (params, cb) => {
  return dispatch => {
    OtpButtonLoader(dispatch, true);
    AccountApi.postFba(params)
      .then(result => {
        if (result.status === 200) {
          dispatch({
            type: FBA_SUBMIT
          })
          OtpButtonLoader(dispatch, false);
        }
        if (result.status === 201) {
          dispatch({
            type: AUTH_ERROR,
            payload: { 'error': result.data.error }
          });
        }
      })
      .catch(() => {
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
        OtpButtonLoader(dispatch, false);
      })
  }
}

export const getDahsboard = () => {
  return dispatch => {
    AccountApi.getDahsboard()
      .then(result => {
        dispatch({
          type: DASHBOARD,
          payload: result.data
        })
      })
      .catch(error => {
        dispatch({
          type: AUTH_ERROR,
          payload: { 'error': AppError['internal_server_error'] }
        });
      })
  }
}

function parseJwt(token) {
  let base64Url = token.split('.')[1];
  let base64 = base64Url.replace('-', '+').replace('_', '/');
  return JSON.parse(window.atob(base64));
}