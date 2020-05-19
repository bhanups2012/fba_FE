import React, { Component, Fragment } from "react";
import { css } from "@emotion/core";
import PacmanLoader from "react-spinners/PacmanLoader";
import Lottie from "react-lottie";
import ReactLoading from "react-loading";
import FadeIn from "react-fade-in";

import './preLoader.css'


import * as legoData from "../../../img/reload.json";

class PreLoader extends Component {

    renderStyle = loadingStyle => {
        const defaultOptions = {
            loop: true,
            autoplay: true,
            animationData: legoData.default,
            rendererSettings: {
                preserveAspectRatio: "xMidYMid slice"
            }
        }

        switch (loadingStyle) {
            case 'dot':
                return this.props.loading ? (
                    <div className="spinner">
                        <div className="bounce1"></div>
                        <div className="bounce2"></div>
                        <div className="bounce3"></div>
                    </div>

                ) : this.props.children ? (
                    this.props.children
                ) : null

            case 'fade-in':
                return this.props.loading ? (
                    <FadeIn>
                        <div className="d-flex justify-content-center align-items-center">
                            <Lottie options={defaultOptions} height={120} width={120} />
                        </div>
                    </FadeIn>
                ) : this.props.children ? (
                    this.props.children
                ) : null

            case 'spinner':
                return this.props.loading ? (
                    <div className="preloader__inline">
                        <div className="Ids-ring">
                            <div />
                            <div />
                            <div />
                            <div />
                        </div>
                    </div>
                ) : this.props.children ? (
                    this.props.children
                ) : null
            case 'swirl':
                return this.props.loading ? (
                    <div className={'preLoaderSwirl modal '.concat(+this.props.loading ? "modelOn" : "modelOff")}>
                     
                            <FadeIn>
                                <div className="d-flex justify-content-center align-items-center">
                                    <Lottie options={defaultOptions} height={120} width={120} />
                                </div>
                            </FadeIn>
                       
                    </div>
                ) : this.props.children ? (
                    this.props.children
                ) : null
        }
    }

    render() {
        const loadingStyle = this.props.loadingStyle
        return (
            <Fragment>
                {this.renderStyle(loadingStyle)}
            </Fragment>
        );
    };
}
export default PreLoader;
