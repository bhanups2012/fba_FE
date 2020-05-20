import 'react-app-polyfill/ie11';
import 'react-app-polyfill/stable';
import React, { Component } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { authorize } from '../modules/module.account';
import { AccountApi } from '../services';
import { AppRouter } from './app-router'

import './index.css'
import PreLoader from './admin/component/preloader/preloader';



class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            loading: true
        }
    }

    componentDidMount() {
        this.props.authorize(AccountApi.token);
        document.title = "FBA - Ready to imporve"
    }

    


    render() {
        return (
            <React.Fragment>
                <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />
                <PreLoader loading={this.props.loading} loadingStyle={"fade-in"} >
                    <React.Fragment>
                        <AppRouter user={this.props.user} />
                    </React.Fragment>
                </PreLoader>

            </React.Fragment>
        );
    }
};

const mapStateToProps = state => ({
    user: state.moduleAccount.user,
    error: state.moduleAccount.error,
    loading: state.loading.isLoading,
});

const mapDispatchToProps = dispatch =>
    bindActionCreators(
        {
            authorize
        },
        dispatch
    );

export default connect(mapStateToProps, mapDispatchToProps)(App);