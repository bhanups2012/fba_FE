import React, { Component ,Fragment} from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { push } from 'react-router-redux';
import Header from '../../account/header/header';
import Footer from '../../component/footer';
import { AppError } from '../../component/appError'
import { AccountApi } from '../../../../services/service.api'
import FormInputField from '../../component/form/FormInputField'
import { LoadingData } from '../../../../modules/module.loading'
import { login, otpVerification,forgetPassword } from '../../../../modules/module.account'
import Button from '@material-ui/core/Button';
import Tooltip from '@material-ui/core/Tooltip';
import Dashboard from '../user/component/dashboard/dashboard';
import PreLoader from '../../component/preloader/preloader'


import './login.css'


class LoginPage extends Component {
  constructor(props) {
    super(props);
    this.registrationAction = this.registrationAction.bind(this);
    this.forgotPasswordAction = this.forgotPasswordAction.bind(this);
    this.showRegistrationForm = this.showRegistrationForm.bind(this);
    this.validate = this.validate.bind(this);
    let isEmpty = value => !value || value === undefined || value === '';
    let isEmail = value => {
      var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return !re.test(String(value).toLowerCase());
    }
    let registration = {};
    this.initField(registration, 'fname', 'Full Name', '', isEmpty)
    this.initField(registration, 'gmail', 'Gmail Address', '', isEmail)
    this.initField(registration, 'userId', 'User Id', '', isEmpty)
    this.initField(registration, 'password', 'Password', '', isEmpty)
    this.initField(registration, 'otp', 'OTP sent! please verify for complete registration', '', isEmpty)

    let login = {};
    this.initField(login, 'username', 'User Id', '', isEmpty)
    this.initField(login, 'password', 'Password', '', isEmpty)

    this.state = {
      registrationAction: false,
      forgotPasswordAction: false,
      loginFormShow: true,
      regFormShow: false,
      registration: registration,
      login: login,
      required: null,
      showError: '',
      userIdExist: null,
      registrationLoading:false,
    };
  }

  initField(state, name, label, value, required) {
    state[name] = {
      value: value,
      required: required,
      label: label
    }
    // this.setState({state[name]:state[name]})
  }

  setField(name, value) {
    if (name !== '') {
      let registration = this.state.registration;
      let field = registration[name];
      field.value = value;
      this.setState({ registration: registration, required: null })
    }
  }

  setLoginField(name, value) {
    if (name !== '') {
      let login = this.state.login;
      let field = login[name];
      field.value = value;
      this.setState({ login: login, required: null })
    }
  }

  getStateValue(container) {
    let result = {};
    Object.keys(container).map(key => {
      result[key] = container[key].value;
      return false;
    })
    return result;
  }

  registrationAction() {
    this.setState(oldState => ({ registrationAction: !oldState.registrationAction }));
  }

  forgotPasswordAction() {
    this.setState(oldState => ({ forgotPasswordAction: !oldState.forgotPasswordAction }));
    this.setState(oldState => ({ loginFormShow: !oldState.loginFormShow }));
  }

  showRegistrationForm() {
    this.setState(oldState => ({ loginFormShow: !oldState.loginFormShow }));
    this.setState(oldState => ({ regFormShow: !oldState.regFormShow }));
    this.setErrorEmpty()
  }

  backToLoagin() {
    this.registrationAction()
    this.showRegistrationForm();
  }

  setErrorEmpty() {
    this.setState({
      required: null,
      showError: '',
      userIdExist: null,
      serverError: ''
    });
  }

  validate(container) {
    let required = {};
    this.setErrorEmpty()
    if(this.state.forgotPasswordAction){
      Object.keys(container).map(key => {
        if (key === 'gmail') {
          let v = container[key];
          if (v && v.required && v.required(v.value)) {
            required[key] = v;
          }
        }
      })
    }else {
    Object.keys(container).map(key => {
      if (key !== 'otp') {
        let v = container[key];
        if (v && v.required && v.required(v.value)) {
          required[key] = v;
        }
      }
    })
    if (this.state.registrationAction) {
      Object.keys(container).map(key => {
        let v = container[key];
        if (v && v.required && v.required(v.value)) {
          required[key] = v;
        }
      })
    }
  }
    if (Object.keys(required).length > 0) {
      this.setState({ required: required, showError: 'Please fill all mendatory field' });
      return false;
    }
    return true;
  }

  onRegistrationSubmit(e) {
    e.preventDefault()
    if (this.validate(this.state.registration)) {
      this.registrationsubmit()
    }
  }

  registrationsubmit() {
    this.setState(oldState => ({ registrationLoading: true }));
    AccountApi.register(
      this.getStateValue(this.state.registration)
    ).then((data) => {
      if (data.status === 200) {
        this.registrationAction();
        this.setState(oldState => ({ registrationLoading: false }));
      } else if (data.status === 201) {
        this.setState({
          showError: data.data.userIdExist,
          userIdExist: data.data.userExist
        });
        this.setState(oldState => ({ registrationLoading: false }));
      } else {
        this.setState({
          showError: AppError["internal_server_error"]
        });
        this.setState(oldState => ({ registrationLoading: false }));
      }

    })
      .catch(error => {
        // this.props.LoadingData(false);
        console.log(error);
        this.setState({
          serverError: AppError["internal_server_error"]
        })
        this.setState(oldState => ({ registrationLoading: false }));
      })
  }

  onotpVerification(e) {
    e.preventDefault()
    if (this.validate(this.state.registration)) {
      this.props.otpVerification(this.getStateValue(this.state.registration));
    }
  }

  onLogin(e) {
    e.preventDefault()
    if (this.validate(this.state.login)) {
      this.props.login(this.getStateValue(this.state.login), d => {
        if (d !== null) {
          this.props.navigate("/");
        }
      });
    }
  }

  forgetPassword(e){
    e.preventDefault()
    if (this.validate(this.state.registration)) {
      this.props.forgetPassword(this.getStateValue(this.state.registration), d => {
        if (d !== null) {
          this.props.navigate("/");
        }
      });
    }
  }
  closeModel = (stateName) => {
    this.setState(oldState => ({ stateName: !oldState.stateName }))
  }

  render() {
    return (
      <React.Fragment>
        <Header user={this.props.user} />
        <div className="login-page">
          <div className="form">
            <p className="message " >
              {this.state.showError}
              {this.state.serverError}
              {this.state.userIdExist}
              {this.props.error && this.props.error}
              {/* {this.props.user && this.props.user}
              {this.props.error && this.props.error} */}

            </p>
            {!this.props.otpSuccess &&
            (
              <div className="alert alert-success">
                <strong>  
                Welcome to FBA. Your Registration has been completed
                 </strong>
              </div>
            )
          }

            {this.state.regFormShow && (
              <form id="rsForm" className="register-form" onRegistrationSubmit={e => this.onSubmit(e)}>

                <FormInputField
                  validation={this.state.required}
                  name="fname"
                  maxLength="50"
                  placeholder="Full Name"
                  value={this.state.registration.fname}
                  onChange={e => this.setField(e.target.name, e.target.value)}
                />

                <FormInputField
                  validation={this.state.required}
                  name="gmail"
                  maxLength="100"
                  placeholder="OTP Verification required"
                  value={this.state.registration.gmail}
                  onChange={e => this.setField(e.target.name, e.target.value)}
                />
                <FormInputField
                  validation={this.state.required}
                  name="userId"
                  maxLength="50"
                  placeholder="User ID"
                  value={this.state.registration.userId}
                  onChange={e => this.setField(e.target.name, e.target.value)}
                />
                <FormInputField
                  validation={this.state.required}
                  name="password"
                  type="password"
                  maxLength="50"
                  placeholder="Password"
                  value={this.state.registration.password}
                  onChange={e => this.setField(e.target.name, e.target.value)}
                />
                <Tooltip title="save">
                <button className="btn btn-primary btn-lg btn-block customButtonRes" 
                       onClick={e => this.onRegistrationSubmit(e)}>
                        <PreLoader loading={this.state.registrationLoading} loadingStyle="dot" >Submit</PreLoader>
                  </button>
                  
                </Tooltip>
                <p className="rs-message">
                  Already registered? <a href="#" onClick={this.showRegistrationForm}>Sign In</a>
                </p>
                <p className="msg" id="resID" />
              </form>
            )}

            {this.state.loginFormShow && (
              <form id="loginForm" className="login-form">
                <FormInputField
                  validation={this.state.required}
                  name="username"
                  maxLength="50"
                  value={this.state.login.username}
                  onChange={e => this.setLoginField(e.target.name, e.target.value)}
                />
                <FormInputField
                  validation={this.state.required}
                  name="password"
                  type="password"
                  maxLength="50"
                  value={this.state.login.password}
                  onChange={e => this.setLoginField(e.target.name, e.target.value)}
                />
                 <button className="btn btn-success"  id="loginBo"
                        onClick={e => this.onLogin(e)}>
                        <PreLoader loading={this.props.loginLoading} loadingStyle="dot" >Login</PreLoader>
                  </button>
                <p className="message">
                  <a href="#" onClick={this.forgotPasswordAction} style={{ color: 'red' }}>Forget Password</a><br /><br />
                        Not registered? <a href="#" onClick={this.showRegistrationForm}>Create an
                        account</a>
                </p>
                <p className="msg" id="loginIDS" />
              </form>
            )}

            {this.state.forgotPasswordAction && (
              <Fragment>
              
              {this.props.forgetPasswordState !== null && this.props.forgetPasswordState.error && (
              <div className="alert alert-danger">
              <strong>  
                {this.props.forgetPasswordState.error && this.props.forgetPasswordState.error}
               </strong>
            </div>
              )}
              {this.props.forgetPasswordState !== null && this.props.forgetPasswordState.success &&(
              <div className="alert alert-success">
              <strong>  
                {this.props.forgetPasswordState.success && this.props.forgetPasswordState.success}
               </strong>
            </div>
              )}
              <div className="login-form">
                <span className="close" onClick={this.forgotPasswordAction}>Back</span>
                <form >
                  <FormInputField
                    validation={this.state.required}
                    name="gmail"
                    maxLength="100"
                    placeholder="Register Gmail Address"
                    value={this.state.registration.gmail}
                    onChange={e => this.setField(e.target.name, e.target.value)}
                  />
                  <div className="btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
                    <button className="btn btn-success" onClick={e => this.forgetPassword(e)} >
                    <PreLoader loading={this.props.forgetPasswordLoading} loadingStyle="dot" >Submit</PreLoader>
                    </button>
                  </div>
                </form>
                
              </div>
              </Fragment>
            )}

            <div className={'modal '.concat(+this.state.registrationAction ? "modelOn" : "modelOff")}>
              <div className="modal-content ">
                  {this.props.otpError &&
            (
              <div className="alert alert-danger">
                <strong>  
                  {this.props.otpError}
                 </strong>
              </div>
            )
          }
                  <form onotpVerification={e => this.onotpVerification(e)}>
                    <FormInputField
                      validation={this.state.required}
                      type="number"
                      name="otp"
                      value={this.state.registration.otp}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </form>
                  <div className="btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
                    <button className="btn btn-success" onClick={e => this.onotpVerification(e)} >
                    <PreLoader loading={this.props.OtpButtonLoader} loadingStyle="dot" >Verify </PreLoader>
                    </button>
                    <button className="btn btn-info" onClick={e => this.registrationAction()}>change gamil address</button>
                  </div>
                </div>
              
            </div>
          </div>
        </div>
        <Footer />
      </React.Fragment>
    );
  }
};

const mapStateToProps = state => ({
  user: state.moduleAccount.user,
  error: state.moduleAccount.error,
  otpSuccess: state.moduleAccount.otpSuccess,
  otpError:state.moduleAccount.otpError,
  loginLoading: state.loading.loginLoading,
  OtpButtonLoader:state.loading.OtpButtonLoader,
  forgetPasswordState:state.moduleAccount.forgetPasswordState,
  forgetPasswordLoading : state.loading.forgetPasswordLoading,


});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      LoadingData,
      Dashboard,
      login,
      otpVerification,
      forgetPassword,
      navigate: path => push(path)
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(LoginPage);