import React, { Component } from "react";
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { push } from 'react-router-redux';
// core components
import GridItem from '../dashboard/component/GridItem';
import GridContainer from '../dashboard/component/GridContainer';
// import Button from '"components/CustomButtons/Button.js"';
import Card from "../dashboard/component//Card/Card.js";
import Header from '../../../../account/header/header';
import CardBody from "../dashboard/component/Card/CardBody.js";
import Tooltip from '@material-ui/core/Tooltip';
import FormTextareaField from '../../../../component/form/FormTextareaField';
import FormInputField from '../../../../component/form/FormInputField'
import './user-profile.css'

class UserProfile extends Component {
  constructor(props) {
    super(props);
    let isEmpty = value => !value || value === undefined || value === '';
    let isEmail = value => {
      var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return !re.test(String(value).toLowerCase());
    }
    let fbaProfile = {};
    this.initField(fbaProfile, 'Gmail Address', 'gmail', '', isEmpty)
    this.initField(fbaProfile, 'User Id', 'userId', '', isEmail)
    this.initField(fbaProfile, 'First Name', "fname", '', isEmpty)
    this.initField(fbaProfile, 'Last Name', "lname", '', isEmpty)
    this.initField(fbaProfile, 'Gender', 'gender', '', isEmpty)
    this.initField(fbaProfile, 'Password', 'password', '', isEmpty)
    this.initField(fbaProfile, 'Contact No.', 'contactNo', '', isEmpty)
    this.initField(fbaProfile, 'About me', 'about', '', isEmpty)

    this.state = {
      fbaProfile: fbaProfile,
      required: null,
      showError: ''
    };
  }

  initField(state, label, name, value, required) {
    state[name] = {
      value: value,
      required: required,
      label: label
    }
  }


  setField(name, value) {
    if (name !== '') {
      let fbaProfile = this.state.fbaProfile;
      let field = fbaProfile[name];
      field.value = value;
      this.setState({ fbaProfile: fbaProfile, required: null })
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
      <div className="form-group">
        <GridContainer>
          <GridItem xs={12} sm={6} md={8}>
            <Card>
              {/* <CardHeader color="primary">
                <h4 className="cardTitleWhite">Edit Profile</h4>
                <p className="cardCategoryWhite">Complete your profile</p>
              </CardHeader> */}
              <CardBody>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={6}>
                    <FormInputField
                      validation={this.state.required}
                      name="gmail"
                      maxLength="50"
                      value={this.state.fbaProfile.gmail}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={6}>
                    <FormInputField
                      validation={this.state.required}
                      name="userId"
                      maxLength="50"
                      value={this.state.fbaProfile.userId}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12} sm={12} md={6}>
                    <FormInputField
                      validation={this.state.required}
                      name="fname"
                      maxLength="50"
                      value={this.state.fbaProfile.fname}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />

                  </GridItem>
                  <GridItem xs={12} sm={12} md={6}>
                    <FormInputField
                      validation={this.state.required}
                      name="lname"
                      maxLength="50"
                      value={this.state.fbaProfile.lname}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                </GridContainer>

                <GridContainer>
                  <GridItem xs={12} sm={12} md={4}>
                    <FormInputField
                      validation={this.state.required}
                      name="Password"
                      maxLength="50"
                      value={this.state.fbaProfile.password}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={4}>
                    <FormInputField
                      validation={this.state.required}
                      name="contactNo"
                      maxLength="50"
                      value={this.state.fbaProfile.contactNo}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={12} md={4}>
                    <FormInputField
                      validation={this.state.required}
                      name="gender"
                      maxLength="50"
                      value={this.state.fbaProfile.gender}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                </GridContainer>
                <GridContainer>
                  <GridItem xs={12} sm={6} md={6}>
                    <FormTextareaField
                      validation={this.state.required}
                      name="about"
                      rows="3"
                      cols="50"
                      value={this.state.fbaProfile.about}
                      onChange={e => this.setField(e.target.name, e.target.value)}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={6} md={6}>
                    <Tooltip title="Update Profile">
                      <button className="btn btn-success activeButton paddingAdded"
                        onClick={e => this.props.fbaProfile({ fbaProfile: true })} >
                        Update
                      </button>
                    </Tooltip>
                  </GridItem>
                </GridContainer>
              </CardBody>
            </Card>
          </GridItem>
        </GridContainer>
     </div>
     </React.Fragment>
    );
  }
}

const mapStateToProps = state => ({
  user: state.moduleAccount.user,
  error: state.moduleAccount.error,
  loading: state.isLoading,
  defaltFBA: state.moduleAccount.defaltFBA,
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      navigate: path => push(path)
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(UserProfile);
