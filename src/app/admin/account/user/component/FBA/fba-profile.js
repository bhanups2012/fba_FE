import React, { Component } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { push } from 'react-router-redux';
import Header from '../../../../account/header/header';
import Footer from '../../../../component/footer';
import { fbaProfile, getfbaProfile } from '../../../../../../modules/module.account';
import { charReplaceSlaseToStar } from '../../../../../../services/util-function';
import GridItem from '../dashboard/component/GridItem';
import GridContainer from '../dashboard/component/GridContainer';
// import Button from '"components/CustomButtons/Button.js"';
import Card from "../dashboard/component//Card/Card.js";
import CardAvatar from "../dashboard/component/Card/CardAvatar.js";
import CardBody from "../dashboard/component/Card/CardBody.js";
import Tooltip from '@material-ui/core/Tooltip';
import avatar from "./img/profile.jpg";
import PreLoader from "../../../../component/preloader/preloader";

import './fba.css'
import Assessment from "@material-ui/icons/Assessment";
import QuestionAnswer from "@material-ui/icons/QuestionAnswer";
import Bookmarks from "@material-ui/icons/Bookmarks";
import Icon from "@material-ui/core/Icon";
import Accessibility from "@material-ui/icons/Accessibility";
import CardHeader from "../dashboard/component/Card/CardHeader";
import CardIcon from "../dashboard/component/Card/CardIcon";
import CardFooter from "../dashboard/component/Card/CardFooter";
import Update from "@material-ui/icons/Update";
import styles from '../dashboard/styleCss/dashboardStyle';
import DateRange from "@material-ui/icons/DateRange";
import LocalOffer from "@material-ui/icons/LocalOffer";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(styles);

class FbaProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showError: ''
    };
  }


  componentDidMount() {

    this.props.getfbaProfile();
  }




  render() {
    const fbaProfileDetail = this.props.fbaProfileDetail
    const url = fbaProfileDetail && fbaProfileDetail.fbaUrl;
    const classes = useStyles;
    return (
      <React.Fragment>
        <Header user={this.props.user} />
        <PreLoader loading={this.props.fbaProfileLoader} loadingStyle={"fade-in"} >
          <GridContainer>
            <GridItem xs={12} sm={6} md={3}>
              <Card profile>
                <CardAvatar profile>
                  <a href="#pablo" onClick={e => e.preventDefault()}>
                    <img src={avatar} alt="..." />
                  </a>
                </CardAvatar>
                <CardBody profile>
                  <h6 className="cardCategory">{this.props.user && this.props.user.name}</h6>
                  <p className="message " > {this.props.error}</p>
                  {fbaProfileDetail && fbaProfileDetail.fbaProfileActiveOrNot ? (
                    <Tooltip title="It will activate Feedback Form URL.">
                      <button className="btn btn-success activeButton"
                        onClick={e => this.props.fbaProfile({ fbaProfileActiveOrNot: true })} >
                        <PreLoader loading={this.props.fbaProfileActiveLoader} loadingStyle="dot" >FBA Activate</PreLoader>
                      </button>
                    </Tooltip>
                  )
                    :
                    (
                      <Tooltip title="It will Deactivate Form URL.">
                        <button className="btn btn-success activeButton"
                          onClick={e => this.props.fbaProfile({ fbaProfileActiveOrNot: false })} >
                          <PreLoader loading={this.props.fbaProfileActiveLoader} loadingStyle="dot" >FBA Deactivate</PreLoader>
                        </button>
                      </Tooltip>
                    )
                  }

                </CardBody>
              </Card>
            </GridItem>
            <GridItem xs={12} sm={6} md={3}>
              <Card>
                <CardHeader color="success" stats icon>
                  <CardIcon color="success">
                    <Assessment />
                  </CardIcon>
                  <p className={classes.cardCategory}>FBA Rating</p>
                  <h3 className={classes.cardTitle}>{fbaProfileDetail && fbaProfileDetail.fbaRate} <small>/10</small></h3>
                  <p className={classes.cardCategory}>It's Avg of all your FBA response</p>
                </CardHeader>
                <CardFooter stats>
                  <div className={classes.stats}>
                    <DateRange />
                Just Updated
              </div>
                </CardFooter>
              </Card>
            </GridItem>
            <GridItem xs={12} sm={6} md={3}>
              <Card >
                <CardHeader color="info" stats icon>
                  <CardIcon color="info">
                    <Icon><Accessibility /></Icon>
                  </CardIcon>
                  <p className={classes.cardCategory}>FBA Given To Others</p>
                  <h3 className={classes.cardTitle}>{fbaProfileDetail && fbaProfileDetail.fba_given_to_others} <small>persons</small></h3>
                  <p className={classes.cardCategory}>Its total no. of FBA you given to others</p>

                </CardHeader>
                <CardFooter stats>
                  <div className={classes.stats}>
                    <DateRange />
                Just Updated
              </div>
                </CardFooter>
              </Card>
            </GridItem>
          </GridContainer>
          <GridContainer>
            <GridItem xs={12} sm={4} md={3}>
              <Card id="fbaLink">
                <CardHeader color="warning" stats icon>
                  <CardIcon color="warning">
                    <Icon> <Bookmarks /></Icon>
                  </CardIcon>
                  <p className={classes.cardCategory}>Your FBA Link</p>
                  <p className={classes.cardTitle}>
                    {this.props.user &&
                      <a href={"https://master.dcg0lxjpr2vzx.amplifyapp.com/" + this.props.user.name + "/" + charReplaceSlaseToStar(url)} className="comments-link" target="_blank">
                        {"https://master.dcg0lxjpr2vzx.amplifyapp.com/" + charReplaceSlaseToStar(url)}
                      </a>
                    }
                  </p>
                  <p className={classes.cardCategory}>User can share this FBA url for own feedback</p>
                </CardHeader>
                <CardFooter stats>
                  <div className={classes.stats}>
                    <LocalOffer />
                 Click on link for more info.
              </div>
                </CardFooter>
              </Card>
            </GridItem>
            <GridItem xs={12} sm={6} md={3}>
              <Card id="totalFba">
                <CardHeader color="info" stats icon>
                  <CardIcon color="info">
                    <Icon> <Accessibility /></Icon>
                  </CardIcon>
                  <p className={classes.cardCategory}>Total FBA Response</p>
                  <h3 className={classes.cardTitle}>
                    {fbaProfileDetail && fbaProfileDetail.totalResponse} <small>persons</small>
                  </h3>
                  <p className={classes.cardCategory}>Person respond in your FBA</p>
                </CardHeader>
                <CardFooter stats>
                  <div className={classes.stats}>
                    <Update />
                Just Updated
              </div>
                </CardFooter>
              </Card>
            </GridItem>
            <GridItem xs={12} sm={6} md={3}>
              <Card id="customComment">
                <div className="card-header">
                  <QuestionAnswer /> suggestion & Comment
                </div>
                <ul className="list-group list-group-flush">
                  {fbaProfileDetail && fbaProfileDetail.comments.map((note) =>
                    <li className="list-group-item">{note}</li>
                  )}
                </ul>
              </Card>
            </GridItem>
          </GridContainer>
          <Footer />
        </PreLoader>
      </React.Fragment >
    );
  }
};

const mapStateToProps = state => ({
  user: state.moduleAccount.user,
  fbaProfileLoader: state.loading.fbaProfileLoader,
  fbaProfileActiveLoader: state.loading.fbaProfileActiveLoader,
  fbaProfileDetail: state.moduleAccount.fbaProfileDetail,
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getfbaProfile,
      fbaProfile,
      navigate: path => push(path)
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(FbaProfile);