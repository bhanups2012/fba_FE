import React, { Component } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import {logout} from '../../../../modules/module.account'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-css-only/css/bootstrap.min.css';
import 'mdbreact/dist/css/mdb.css';
import Home from "@material-ui/icons/Home";
import Contacts from "@material-ui/icons/Contacts";
import Book from "@material-ui/icons/Book";
import './header.css'

import logo from './img/logo.png';

import { Link } from "react-router-dom";
import Headers from './userHeader/adminNavbarLink'
import { push } from "connected-react-router";



class Header extends Component {

  constructor(props) {
    super(props);
    this.state = {
      minMax: false
    }
  }

  setMinMAx = () => {
    this.setState(oldState => ({ minMax: !oldState.minMax }));
  }

  

  render() {
    return (
      <React.Fragment>
        { this.props.user===undefined ? (
          <nav className="navbar navbar-expand-lg navbar-dark fixed-top scrolling-navbar headerSticky">
            <div className="container">
              <a className="navbar-brand" href="#"><img src={logo} alt="My logo" className='imgId' /></a>
              <button className="navbar-toggler" onClick={() => this.setMinMAx()} type="button" data-toggle="collapse" data-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon" />
              </button>
              <div className={'collapse navbar-collapse '.concat(+this.state.minMax ? "show" : "")} id="navbarTogglerDemo02">
                <ul className="navbar-nav mr-auto smooth-scroll">
                  <li className="nav-item">
                    <Link to="/">
                      <a className="nav-link" href="#"><Home />Home <span className="sr-only">(current)</span></a>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/about">
                      <a className="nav-link" href="#" data-offset={90}><Book />About us</a>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/login">
                      <a className="nav-link" href="#" data-offset={30}><Contacts />Login</a>
                    </Link>
                  </li>
                  {/* <li className="nav-item">
                    <Link to="/blogs">
                      <a className="nav-link" href="#" data-offset={100}>Blog</a>
                    </Link>
                  </li> */}
                </ul>
                {/* Social Icon  */}
                {/* <ul className="navbar-nav nav-flex-icons">
                  <li className="nav-item">
                    <a className="nav-link" href=""><i className="fab fa-facebook-f" /></a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href=""><i className="fab fa-twitter" /></a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href=""><i className="fab fa-instagram" /></a>
                  </li>
                </ul> */}
              </div>
            </div>
          </nav>


        ) : (
            
            <Headers user={this.props.user} state={this.state} setMinMAx={(e)=> this.setMinMAx()} prvProps={this.props}/>
          )}

      </React.Fragment>
    );
  }
};


const mapStateToProps = state => ({
  user: state.moduleAccount.user,
});

const mapDispatchToProps = dispatch =>
 bindActionCreators(
   {
     logout,
     navigate:() => push('/'),
     navigateTo: path =>(path)
   },
   dispatch
 );

export default connect(mapStateToProps, mapDispatchToProps)(Header);
