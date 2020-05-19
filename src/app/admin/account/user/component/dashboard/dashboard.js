import React, { Component, Fragment } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { push } from 'react-router-redux';
import Header from '../../../header/header'
import BarChart from './component/QuetionCategorybar'
import RatingChart from './component/ratingChart'
import Footer from '../../../../component/footer'
import GridItem from './component/GridItem';
import GridContainer from './component/GridContainer';
import { getDahsboard} from '../../../../../../modules/module.account';
class Dashboard extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount(){
    this.props.getDahsboard();
  }

  render() {
    return (
      <Fragment>
        <Header />
        <GridContainer>
          <GridItem xs={12} sm={6} md={6}>
          <p className="text-center w-responsive mx-auto my-1">Feedback Analysis based FBA rating graph in Last 6 month</p>
            <RatingChart dashboard={this.props.dashboard}/>
          </GridItem>
          <GridItem xs={12} sm={6} md={6}>
          <p className="text-center w-responsive mx-auto my-1">Feedback Analysis based on question response in FBA-Form</p>
            <BarChart dashboard={this.props.dashboard}/>
          </GridItem>
        </GridContainer>
        <Footer />
      </Fragment>
    )
  }
}

const mapStateToProps = state => ({
  user: state.moduleAccount.user,
  dashboard: state.moduleAccount.dashboard,
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
     getDahsboard,
     navigate: path => push(path)
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
