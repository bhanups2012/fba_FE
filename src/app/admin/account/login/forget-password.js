
import React, { Component } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { push } from 'react-router-redux';
import Header from '../../account/header/header';
import { otpVerification } from '../../../../modules/module.account'
class ForgetPassword extends Component {
    constructor(props) {
        super(props);
        let forgetPassword = {};
        this.initField(forgetPassword, 'gmail', 'Gmail Address', '', isEmail)
        this.initField(forgetPassword, 'otp', 'Enter Otp', '', isEmpty)

        this.state = {
            forgetPassword: forgetPassword,
            otpSuccess: true,
            required: null,
            showError: '',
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
            let forgetPassword = this.state.forgetPassword;
            let field = forgetPassword[name];
            field.value = value;
            this.setState({ forgetPassword: forgetPassword, required: null })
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


    render() {
        return (
            <React.Fragment>
                <Header user={this.props.user} />
                <div className="login-page">
                    <div className="form">
                        <form id="rsForm" className="register-form" onforgetPasswordSubmit={e => this.onSubmit(e)}>
                            {this.state.step1 === 'step1' ? (
                                <FormInputField
                                    validation={this.state.required}
                                    name="gmail"
                                    maxLength="50"
                                    placeholder="Gmail Address"
                                    value={this.state.forgetPassword.gmail}
                                    onChange={e => this.setField(e.target.name, e.target.value)}
                                />
                            ) : (
                                    <FormInputField
                                        validation={this.state.required}
                                        name="otp"
                                        maxLength="50"
                                        placeholder="Enter OTP"
                                        value={this.state.forgetPassword.otp}
                                        onChange={e => this.setField(e.target.name, e.target.value)}
                                    />
                                )}
                        </form>
                    </div>
                </div>
            </React.Fragment>
        );
    }

}

const mapStateToProps = state => ({
    error: state.moduleAccount.error,
    loading: state.isLoading,
    otpSuccess: state.moduleAccount.otpSuccess,
});

const mapDispatchToProps = dispatch =>
    bindActionCreators(
        {
            LoadingData,
            otpVerification,
            navigate: path => push(path)
        },
        dispatch
    );

export default connect(mapStateToProps, mapDispatchToProps)(ForgetPassword);