import React, { Component } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { push } from 'react-router-redux';
import Header from '../../../header/header';
import Footer from '../../../../component/footer';
import { getfbaProfile, otpVerification, postUserVerify, postFba } from '../../../../../../modules/module.account'
import FormRadioField from '../../../../component/form/FormRadioField'
import FormInputField from '../../../../component/form/FormInputField'
import Tooltip from '@material-ui/core/Tooltip';
import { RATING_ANSWERS, QUESTIONS, APP_NAME } from '../../../../../../services/props';
import { AppError } from '../../../../../../utils/errors'
import { charReplaceStarToSlase } from '../../../../../../services/util-function';

import './fba.css'
import PreLoader from "../../../../component/preloader/preloader";

class FBA extends Component {
  constructor(props) {
    super(props);
    this.onOtpVerification = this.onOtpVerification.bind(this);
    let isEmpty = value => !value || value === undefined || value === '';
    let isEmail = value => {
      var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return !re.test(String(value).toLowerCase());
    }
    let fbaQuestions = {};
    this.initField(fbaQuestions, 'q1', QUESTIONS.Q1.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q2', QUESTIONS.Q2.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q3', QUESTIONS.Q3.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q4', QUESTIONS.Q4.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q5', QUESTIONS.Q5.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q6', QUESTIONS.Q6.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q7', QUESTIONS.Q7.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q8', QUESTIONS.Q8.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q9', QUESTIONS.Q9.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'q10', QUESTIONS.Q10.replace("{name}", this.props.match.params.name), '', isEmpty)
    this.initField(fbaQuestions, 'comment', "Suggestion & Note", '', false)

    let userVerification = {};
    this.initField(userVerification, 'gmail', 'Gmail Address', '', isEmail)
    this.initField(userVerification, 'otp', 'OTP sent! please verify for complete user verification', '', isEmpty)


    this.state = {
      fbaQuestions: fbaQuestions,
      userVerification: userVerification,
      otpSuccess: false,
      activeStep: "1",
      required: null,
      showError: ''
    };
  }

  initField(state, name, label, value, required) {
    state[name] = {
      value: value,
      required: required,
      label: label
    }
  }

  // componentDidMount(){
  //   this.props.getDefaultFBA();
  // }

  setField(name, value) {
    if (name !== '') {
      let fbaQuestions = this.state.fbaQuestions;
      let field = fbaQuestions[name];
      field.value = value;
      this.setState({ fbaQuestions: fbaQuestions, required: null })
    }
  }

  setFieldUserVerify(name, value) {
    if (name !== '') {
      let userVerification = this.state.userVerification;
      let field = userVerification[name];
      field.value = value;
      this.setState({ userVerification: userVerification, required: null })
    }
  }

  getStateValueUserVerify(container) {
    let result = {};
    result["userIdRequest"] = charReplaceStarToSlase(this.props.match.params.id);
    Object.keys(container).map(key => {
      result[key] = container[key].value;
      return false;
    })
    return result;
  }

  getStateValue(container) {
    let result = {};
    result["userIdRequest"] = charReplaceStarToSlase(this.props.match.params.id);
    result["gmail"] = this.state.userVerification.gmail.value;
    Object.keys(container).map(key => {
      result[key] = container[key].value;
      return false;
    })
    return result;
  }

  setErrorEmpty() {
    this.setState({
      required: null,
      showError: ''
    });
  }

  validate(container) {
    let required = {};
    this.setErrorEmpty()

    Object.keys(container).map(key => {
      let v = container[key];
      if (v && v.required && v.required(v.value)) {
        required[key] = v;
      }
    })
    if (Object.keys(required).length > 0) {
      this.setState({ required: required, showError: 'Please fill all mendatory field' });
      return false;
    }
    return true;
  }

  validateUserVerify(container) {
    let required = {};
    this.setErrorEmpty()

    if (this.props.userVerify) {
      Object.keys(container).map(key => {
        let v = container[key];
        if (v && v.required && v.required(v.value)) {
          required[key] = v;
        }
      })
    } else {
      Object.keys(container).map(key => {
        let v = container[key];
        if (key !== "otp") {
          if (v && v.required && v.required(v.value)) {
            required[key] = v;
          }
        }
      })
    }

    if (Object.keys(required).length > 0) {
      this.setState({ required: required, showError: 'Please fill mendatory field' });
      return false;
    }
    return true;
  }

  onUserVerifySubmit(e) {
    e.preventDefault()
    if (this.validateUserVerify(this.state.userVerification)) {
      this.props.postUserVerify(this.getStateValueUserVerify(this.state.userVerification))
    }
  }

  onfbaSubmit(e) {
    e.preventDefault()
    if (this.validate(this.state.fbaQuestions)) {
      this.props.postFba(this.getStateValue(this.state.fbaQuestions))
    }
  }



  onOtpVerification(e) {
    e.preventDefault()
    if (this.validateUserVerify(this.state.userVerification)) {
      this.props.otpVerification(this.getStateValue(this.state.userVerification), d => {

      });
    }
  }

  render() {
    return (
      <React.Fragment>
        <Header user={this.props.user} />
        
            
          <div className="container custom_container">
          {this.props.postSubmitResponse ?  (
            <div className="card">
              <div className="card-body">
                <h3>Thanks for your valuable FBA to "<b>{this.props.match.params.name}</b>"</h3>
                <p>This FBA system will update the "FBA Rating" of <b>{this.props.match.params.name}</b> in FBA Profile.</p>
                <p>This FBA system will update the Your "FBA review Given To Others" of your in FBA Profile.</p>
                <p>FBA have lots of feature for analysis & View of your personality. </p>
                <p>Please Visit & Explore for more : <a href="/" className="comments-link" target="_blank">{APP_NAME}</a> </p>

              </div>
            </div>
          ):(
            <React.Fragment>

            {this.state.showError && (
              <div className="alert alert-danger">
                <strong>{this.state.showError}</strong>

              </div>
            )}
            {this.props.error && (
              <div className="alert alert-danger">
                <strong>{this.props.error}</strong>
              </div>
            )}
            {this.props.otpError && (
              <div className="alert alert-danger">
                <strong>{this.props.otpError}</strong>
              </div>
            )}
            <div className="card">

              <div className="d-flex align-items-start bg-light">
                <div className="p-2 border">
                  <a onClick={e => this.setState({ activeStep: "1" })}>
                    <label className={"btn btn-primary customButton seprate ".concat(this.state.activeStep === "1" ? 'active' : '')}>
                      Step 1
                  </label>
                  </a>
                </div>

                <div className="p-2 border">
                  <a onClick={e => this.setState({ activeStep: "2" })}>
                    <label className={"btn btn-primary customButton seprate ".concat(this.state.activeStep === "2" ? 'active' : '')}>
                      Step 2
                  </label>
                  </a>
                </div>
                <div className="p-2 border">
                  <a onClick={e => this.setState({ activeStep: "3" })}>
                    <label className={"btn btn-primary customButton seprate ".concat(this.state.activeStep === "3" ? 'active' : '')}>
                      Step 3
            </label>
                  </a>
                </div>
              </div>
              <div className="card-body">
                <form>
                  {this.state.activeStep === '1' && (
                    <React.Fragment>

                      <h3>You are starting FBA for "<b>{this.props.match.params.name}</b>"</h3>
                      <p>
                        Feedback is the difference between your intended outcome, and the one that occurred.
                        They said this but meant that. If there is no difference, there is no feedback, and nothing learned
                        but maybe a gain in confidence.
                      </p>
                      <p>
                        Feedback analysis is used for better performance.
                        It leads to more informed decisions. Best Practices is feedback analysis in aggregate.
                        It is the conclusion from experiments across an industry.
                    </p>
                      <p> FBA(Feedback analysis) you can't submit without registration. <a href='/login'>Register here</a>
                      </p>
                      <div className="w-50 p-3">
                        {this.props.otpSuccess ? (
                          <form >
                            {this.props.userVerify ? (
                              <FormInputField
                                validation={this.state.required}
                                name="otp"
                                maxLength="50"
                                placeholder="Enter OTP"
                                value={this.state.userVerification.otp}
                                onChange={e => this.setFieldUserVerify(e.target.name, e.target.value)}
                              />
                            ) : (
                                <FormInputField
                                  validation={this.state.required}
                                  name="gmail"
                                  maxLength="100"
                                  placeholder="Gmail Address"
                                  value={this.state.userVerification.gmail}
                                  onChange={e => this.setFieldUserVerify(e.target.name, e.target.value)}
                                />
                              )
                            }
                          </form>
                        ) : (
                            <p>
                              User Verify done. Please proceed for FBA
                            </p>
                          )}

                      </div>
                    </React.Fragment>
                  )}

                  {this.state.activeStep === '2' && (
                    <React.Fragment>
                      <FormRadioField
                        name="q1"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q1}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q2"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q2}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q3"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q3}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q4"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q4}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q5"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q5}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                    </React.Fragment>
                  )}

                  {this.state.activeStep === '3' && (
                    <React.Fragment>
                      <FormRadioField
                        name="q6"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q6}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q7"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q7}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q8"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q8}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q9"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q9}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <FormRadioField
                        name="q10"
                        items={RATING_ANSWERS}
                        require={true}
                        value={this.state.fbaQuestions.q10}
                        onChange={e => this.setField(e.target.name, e.target.value)}
                      />
                      <div className="input-group textboxCustom">
                        <div className="input-group-prepend">
                          <span className="input-group-text">Suggestion & Note</span>
                        </div>
                        <textarea
                          className="form-control"
                          aria-label="With textarea"
                          name="comment"
                          onChange={e => this.setField(e.target.name, e.target.value)}></textarea>
                      </div>
                    </React.Fragment>
                  )}

                  {!this.props.otpSuccess && this.state.activeStep === '1' ? (
                    <Tooltip title="Next Step">
                      <button
                        type="button"
                        className='btn btn-light'
                        onClick={e => this.setState({ activeStep: "2" })}
                      >
                        Next
                  </button>
                    </Tooltip>)
                    : ''}

                  {this.state.activeStep === '2' ? (
                    <React.Fragment>
                      <Tooltip title="Previous Step">
                        <button
                          type="button"
                          className='btn btn-light'
                          onClick={e => this.setState({ activeStep: "1" })}
                        >
                          <i className="fad fa-arrow-alt-right">Previous</i>
                        </button>
                      </Tooltip>
                      <Tooltip title="Next Step">
                        <button
                          type="button"
                          className='btn btn-light'
                          onClick={e => this.setState({ activeStep: "3" })}
                        >
                          Next
                 </button>
                      </Tooltip>
                    </React.Fragment>
                  ) : ''}

                  {this.state.activeStep === '3' && (
                    <Tooltip title="Previous Step">
                      <button
                        type="button"
                        className='btn btn-light'
                        onClick={e => this.setState({ activeStep: "2" })}
                      >
                        <i className="fad fa-arrow-alt-right">Previous</i>
                      </button>
                    </Tooltip>
                  )}
                  {this.props.otpSuccess ? (

                    <React.Fragment>
                      {this.props.userVerify ? (
                        <Tooltip title="OTP Verify">
                          <button
                            type="button"
                            className='btn btn-success'
                            onClick={e => this.onOtpVerification(e)}
                          >
                            <PreLoader loading={this.props.OtpButtonLoader} loadingStyle="dot" >Verify </PreLoader>
                          </button>
                        </Tooltip>
                      ) : (
                          <Tooltip title="Verify User ">
                            <button
                              type="button"
                              className='btn btn-success'
                              onClick={e => this.onUserVerifySubmit(e)}
                            >
                              <PreLoader loading={this.props.OtpButtonLoader} loadingStyle="dot" > Verify </PreLoader>
                            </button>
                          </Tooltip>
                        )}
                    </React.Fragment>

                  ) : (
                      <Tooltip title="save">
                        <button
                          type="button"
                          className='btn btn-success'
                          onClick={e => this.onfbaSubmit(e)}
                        >
                          <PreLoader loading={this.props.OtpButtonLoader} loadingStyle="dot" >save</PreLoader>
                        </button>
                      </Tooltip>
                    )}
                </form>
              </div>
            </div>
            </React.Fragment>
            )}
          </div>
       
         
        <Footer />
      </React.Fragment >
    );
  }
};

const mapStateToProps = state => ({
  user: state.moduleAccount.user,
  OtpButtonLoader: state.loading.OtpButtonLoader,
  fbaProfileDetail: state.moduleAccount.fbaProfileDetail,
  userVerify: state.moduleAccount.userVerify,
  otpSuccess: state.moduleAccount.otpSuccess,
  error: state.moduleAccount.error,
  otpError: state.moduleAccount.otpError,
  postSubmitResponse: state.moduleAccount.postSubmitResponse
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getfbaProfile,
      otpVerification,
      postUserVerify,
      postFba,
      navigate: path => push(path)
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(FBA);