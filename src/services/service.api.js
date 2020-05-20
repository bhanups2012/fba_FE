
import FileSaver from 'file-saver'

const axios = require('axios');
let isAbsoluteURLRegex = /^(?:\w+:)\/\//;
const API_URL = 'http://3.23.190.231/'

axios.interceptors.request.use(function (config) {
    if (!isAbsoluteURLRegex.test(config.url)) {
        config.url = API_URL + config.url;
        console.log(config);
     }       
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  });
  
export const AccountApi = {
    token: () => localStorage.getItem('jwt'),
    setToken: token => localStorage.setItem('jwt', token),
    logout: () => localStorage.removeItem('jwt'),
    login: params => axios.post('account/login', params),
    register: params => axios.post('account/registration', params),
    otpVerify: params => axios.post('account/otpVerify', params),
    userVerify:  (params) => axios.post('account/userVerify',params),   
    registerUpdate: params => axios.put('account/registerUpdate', params, authHeader()),
    forgetPassword: params => axios.post('account/forgetPassword', params),
    profile: () => axios.get('refresh/', authHeader()),
    getfbaProfile: () => axios.get('fba/fbaProfile', authHeader()),
    fbaProfile:  (params) => axios.post('fba/fbaProfile',params, authHeader()),
    postFba:  params => axios.post('fba/postFba',params),   
    getDahsboard: () => axios.get('fba/dashboard', authHeader()),
   };
   


export const authHeader = (params, header) => {
    let result = {
        headers: header ? header : {},
        params: params,
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Content-Security-Policy":"upgrade-insecure-requests"
    };
    var hours = 1;
    var setupTime = localStorage.getItem('setupTime');
    if (setupTime == null) {
        var now = new Date().getTime();
        localStorage.setItem('setupTime', now);
    } else {
        if (now - setupTime > hours * 60 * 60 * 1000) {

        }
    }
    
    let token = localStorage.getItem('jwt');
    if (token !== undefined) {
        result.headers = { Authorization: 'Bearer '.concat(token)}
    }
    return result;
}