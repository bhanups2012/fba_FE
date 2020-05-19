import React from "react";
import classNames from "classnames";
import { useHistory } from "react-router-dom";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import MenuItem from "@material-ui/core/MenuItem";
import MenuList from "@material-ui/core/MenuList";
import Grow from "@material-ui/core/Grow";
import Paper from "@material-ui/core/Paper";
import ClickAwayListener from "@material-ui/core/ClickAwayListener";
import Hidden from "@material-ui/core/Hidden";
import Poppers from "@material-ui/core/Popper";
import Divider from "@material-ui/core/Divider";
import Icon from "@material-ui/core/Icon";

import Person from "@material-ui/icons/Person";
import Star from "@material-ui/icons/Star";
import Home from "@material-ui/icons/Home";
import Notifications from "@material-ui/icons/Notifications";
import Dashboard from "@material-ui/icons/Dashboard";
import Search from "@material-ui/icons/Search";
import CustomInput from "./CustomInput";
// core components  
import Button from "./Button";
import styles from "./headerLinksStyle";
import logo from '../img/logo.png';

import { Link } from "react-router-dom";

const useStyles = makeStyles(styles);

export default function AdminNavbarLinks(props) {
  const classes = useStyles();
  const [openNotification, setOpenNotification] = React.useState(null);
  const [openProfile, setOpenProfile] = React.useState(null);
  const handleClickNotification = event => {
    if (openNotification && openNotification.contains(event.target)) {
      setOpenNotification(null);
    } else {
      setOpenNotification(event.currentTarget);
    }
  };
  const handleCloseNotification = () => {
    setOpenNotification(null);
  };
  const handleClickProfile = event => {
    if (openProfile && openProfile.contains(event.target)) {
      setOpenProfile(null);
    } else {
      setOpenProfile(event.currentTarget);
    }
  };
  const handleCloseProfile = () => {
    setOpenProfile(null);
  };
  const history = useHistory();
  return (
    <React.Fragment>
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top scrolling-navbar headerSticky">
        <div className="container">
          <a className="navbar-brand" href="#"><img src={logo} alt="My logo" className='imgId' /></a>
          <button className="navbar-toggler" onClick={() => props.setMinMAx()} type="button" data-toggle="collapse" data-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className={'collapse navbar-collapse '.concat(+props.state.minMax ? "show" : "")} id="navbarTogglerDemo02">
            <ul className="navbar-nav mr-auto smooth-scroll">
              <li className="nav-item">
                <Link to="/">
                  <a className="nav-link" href="#"> <Home />Dashboard <span className="sr-only">(current)</span></a>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/FbaProfile">
                  <a className="nav-link" href="#" data-offset={90}><Star />FBA-Profile</a>
                </Link>
              </li>

              {/* <li className="nav-item">
                <Link to="/about">
                  <a className="nav-link" href="#" data-offset={100}>Custom-Feedback</a>
                </Link>
              </li> */}
              {/* <li className="nav-item">
                <Link to="/blogs">
                  <a className="nav-link" href="#" data-offset={100}>Blogs</a>
                </Link>
              </li> */}
            </ul>
            <div>
              <div className={classes.searchWrapper}>
                <CustomInput
                  formControlProps={{
                    className: classes.margin + " " + classes.search
                  }}
                  inputProps={{
                    placeholder: "Search",
                    inputProps: {
                      "aria-label": "Search",
                      "style": {
                        "widht": "25em",
                      }
                    }
                  }}
                />
                <Button color="white" aria-label="edit" justIcon round>
                  <Search />
                </Button>
              </div>

              <div className={classes.manager}>
                <Button
                  color={window.innerWidth > 959 ? "transparent" : "white"}
                  justIcon={window.innerWidth > 959}
                  simple={!(window.innerWidth > 959)}
                  aria-owns={openNotification ? "notification-menu-list-grow" : null}
                  aria-haspopup="true"
                  onClick={handleClickNotification}
                  className={classes.buttonLink}
                >
                  <Notifications className={classes.icons} />
                  <span className={classes.notifications}>3</span>
                  <Hidden mdUp implementation="css">
                    <p onClick={handleCloseNotification} className={classes.linkText}>
                      Notification
            </p>
                  </Hidden>
                </Button>
                <Poppers
                  open={Boolean(openNotification)}
                  anchorEl={openNotification}
                  transition
                  disablePortal
                  className={
                    classNames({ [classes.popperClose]: !openNotification }) +
                    " " +
                    classes.popperNav
                  }
                >
                  {({ TransitionProps, placement }) => (
                    <Grow
                      {...TransitionProps}
                      id="notification-menu-list-grow"
                      style={{
                        transformOrigin:
                          placement === "bottom" ? "center top" : "center bottom"
                      }}
                    >
                      <Paper>
                        <ClickAwayListener onClickAway={handleCloseNotification}>
                          <MenuList role="menu">
                            <MenuItem
                              onClick={handleCloseNotification}
                              className={classes.dropdownItem}
                            >
                              We are working on This
                    </MenuItem>
                            <MenuItem
                              onClick={handleCloseNotification}
                              className={classes.dropdownItem}
                            >
                              Its very intresting Feature
                    </MenuItem>
                            <MenuItem
                              onClick={handleCloseNotification}
                              className={classes.dropdownItem}
                            >
                              ASAP it will be live
                    </MenuItem>

                          </MenuList>
                        </ClickAwayListener>
                      </Paper>
                    </Grow>
                  )}
                </Poppers>
              </div>
              <div className={classes.manager}>
                <Button
                  color={window.innerWidth > 959 ? "transparent" : "white"}
                  justIcon={window.innerWidth > 959}
                  simple={!(window.innerWidth > 959)}
                  aria-owns={openProfile ? "profile-menu-list-grow" : null}
                  aria-haspopup="true"
                  onClick={handleClickProfile}
                  className={classes.buttonLink}
                >
                  <Person className={classes.icons} />
                  <Hidden mdUp implementation="css">
                    <p className={classes.linkText}>Profile</p>
                  </Hidden>
                </Button>
                <Poppers
                  open={Boolean(openProfile)}
                  anchorEl={openProfile}
                  transition
                  disablePortal
                  className={
                    classNames({ [classes.popperClose]: !openProfile }) +
                    " " +
                    classes.popperNav
                  }
                >
                  {({ TransitionProps, placement }) => (
                    <Grow
                      {...TransitionProps}
                      id="profile-menu-list-grow"
                      style={{
                        transformOrigin:
                          placement === "bottom" ? "center top" : "center bottom"
                      }}
                    >
                      <Paper>
                        <ClickAwayListener onClickAway={handleCloseProfile}>
                          <MenuList role="menu">
                            {/* <MenuItem
                              onClick={handleCloseProfile}
                              className={classes.dropdownItem}
                            >
                               <Link to="/updateProfile">
                                <a className="nav-link" href="#" data-offset={100}>Profile</a>
                              </Link> 
                            </MenuItem> */}
                            <MenuItem
                              onClick={handleCloseProfile}
                              className={classes.dropdownItem}
                            >
                              <Link to="/about">About us</Link>

                            </MenuItem>
                            <Divider light />
                            <MenuItem
                              onClick={() => {
                                props.prvProps.logout();
                                history.push("/");
                              }}
                              className={classes.dropdownItem}
                            >
                              <Link to="/#"> Logout</Link>
                            </MenuItem>
                          </MenuList>
                        </ClickAwayListener>
                      </Paper>
                    </Grow>
                  )}
                </Poppers>
              </div>
            </div>
            <ul className="navbar-nav nav-flex-icons">
              <li className="nav-item nav-link">
                {props.user.name}
              </li>
            </ul>
          </div>
        </div>
      </nav>

    </React.Fragment>
  );
}
