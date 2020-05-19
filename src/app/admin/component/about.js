import React, { Component } from "react";
import { withRouter } from "react-router";
import Header from '../account/header/header';
import Footer from './footer'
import myPic from './img/myPic.jpg';

import './about.css'
class About extends Component {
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
        <Header user={this.props.user}/>
        <div>
        <main id="about_founder">
            <div className="container-fluid" style={{ backgroundColor: '#323438' }}>
              {/* First container */}
              <div className="container pt-3">
                {/* Section About */}
                <section id="about" className="section pt-2 pb-5">
                  {/*Secion heading*/}
                  <h1 className="text-center white-text text-uppercase font-weight-bold mt-5 mb-3 mt-4 wow fadeIn" data-wow-delay="0.2s">About
                          me - Rajawat  </h1>
                  {/*Section description*/}
                  <p className="text-center white-text text-uppercase font-weight-bold  wow fadeIn" data-wow-delay="0.2s">All about
                          my passion</p>
                  <div className="line wow fadeIn" data-wow-delay="0.2s" />
                  {/* First row */}
                  <div className="row mt-5 pt-5">
                    {/*First column*/}
                    <div className="col-lg-5 col-md-12 mb-5 wow fadeIn" data-wow-delay="0.4s">
                      {/*Image*/}
                      <img src={myPic} className="img-fluid z-depth-1" alt="My photo" />
                    </div>
                    {/*/First column*/}
                    {/*Second column*/}
                    <div className="col-lg-6 offset-lg-1 col-md-12 wow fadeIn" data-wow-delay="0.4s">
                      {/*Description*/}
                      <p className="grey-text mb-4" align="justify">Consider myself as a web technologies enthusiast and I have worked in
                      many projects to develop web applications. During my bachelor degree I
                      started getting data analysis and as of now I am very intrigued by any matter
                      related with the analysis of data and their behaviour. Any matters of natural
                      language processing, web app development spatiotemporal are my area of interest
                       at the centre of my research</p>
                      <p className={"grey-text mb-4 ".concat(+this.state.minMax ? "" : "readMode")} align="justify">
                        •	Experience in ERP, Governance, Low firm and Banking domain.
                        •	Experience on Product and Project Development.
                        •	Currently working as Programmer/Java Full stack Developer.
                        •	An experienced Full Stack Developer and team player with excellent communication and interpersonal skills who has the ability to work independently under pressure
                        •	Experience in Japanese culture and language other than English.
                        •	Worked in Japanese and English project as a technical profile.
                       </p>
                      <a className={"btn btn btn-outline-white waves-effect ".concat(+this.state.minMax ? "readMode" : "")} onClick={() => this.setMinMAx()}>Read more</a>
                      <a className={"btn btn btn-outline-white waves-effect ".concat(+this.state.minMax ? "" : "readMode")} onClick={() => this.setMinMAx()}>Read less</a>

                    </div>
                    {/*/Second column*/}
                  </div>
                  {/* /.First row */}
                </section>
                {/* /.Section About */}
              </div>
            </div>
            {/* /.First container */}
            {/* Second container */}
            <div className="container">
              {/* Second section */}
              <section id="services" className="section feature-box pt-3 pb-4">
                {/*Secion heading*/}
                <h1 className="text-center text-uppercase font-weight-bold  mt-5 mb-3 mt-4 wow fadeIn"
                  data-wow-delay="0.2s">
                  technical Skills set
                </h1>
                {/*Section description*/}
                <p className="text-center  text-uppercase font-weight-bold  wow fadeIn" data-wow-delay="0.2s">All about my work</p>
                <div className="line  wow fadeIn" data-wow-delay="0.2s" />
                {/*First row*/}
                <div className="row my-5 pt-4 wow fadeIn" data-wow-delay="0.2s">
                  <div className="col-lg-3 col-md-6 text-center pt-4">
                    <div className="icon-area">
                      <div className="circle-icon">
                        <i className="fas fa-fire" />
                      </div>
                      <br />
                      <strong>Primary language</strong>
                      <p>Java/JEE , Data Structure, Spring Framework, ReactJs, Hibernate </p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 text-center pt-4">
                    <div className="icon-area">
                      <div className="circle-icon">
                        <i className="fas fa-star" />
                      </div>
                      <br />
                      <strong>Backend Frameworks</strong>
                      <p>Spring Microservies , Spring web MVC, Spring boot, Spring Security, Spring AOP, Spring Cloud, Spring eureka, Spring hateoas, Spring Data, Spring RestFul web services,socket programming, Node JS , ExpressJS</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 text-center pt-4">
                    <div className="icon-area">
                      <div className="circle-icon">
                        <i className="fas fa-palette" />
                      </div>
                      <br />
                      <strong>Front End </strong>
                      <p>React.js, Redux Thunk, Redux Saga, AngularJS Html CSS, JS, JQuery,
                      Ajax,Material design Bootstrap,  JSP, ChartJS, Dashboard interfaces,
                         Material UI/Core </p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 text-center pt-4">
                    <div className="icon-area">
                      <div className="circle-icon">
                        <i className="fas fa-cloud" />
                      </div>
                      <br />
                      <strong>Cloud & Platform</strong>
                      <p>AWS Cloud SAAS, DA Dockers, Gitlab, Tortoise SVN, Git hub ,
                        Blockchain Hyper ledger fabric, Windows, VM ware Linux</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 text-center pt-4">
                    <div className="icon-area">
                      <div className="circle-icon">
                        <i className="fas fa-laptop" />
                      </div>
                      <br />
                      <strong>Databases & Tools</strong>
                      <p>MySQL, Postgrey, Couchdb, Dynamodb aws, MongoDB, STS, Visual Studio IDE, SqlYog, Eclipse IDE, Sonar Cubes</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 text-center pt-4">
                    <div className="icon-area">
                      <div className="circle-icon">
                        <i className="fas fa-laptop" />
                      </div>
                      <br />
                      <strong>Q&A Frameworks</strong>
                      <p>Junit, Selenium, JMokito, Jacoco, Firebugs, Sonar Lint, Sonar Cubes, Test Case experience in both English & Japanese. </p>
                    </div>
                  </div>
                </div>
                {/*/First row*/}
              </section>
              {/* /.Second section */}
            </div>
            {/*/Second container*/}
            {/*Third container*/}
            <div className="container-fluid" style={{ backgroundColor: '#e8eaec' }}>
              <div className="container-fluid">
                {/*Section: Main portfolio*/}
                <section id="portfolio" className="section pt-3 pb-3">
                  <h1 className="text-center text-uppercase font-weight-bold mt-5 mb-3 mt-5 wow fadeIn" data-wow-delay="0.2s">My
                          projects</h1>
                  {/*Section description*/}
                  <p className="text-center w-responsive mx-auto text-uppercase font-weight-bold wow fadeIn" data-wow-delay="0.2s">All
                          about my work</p>
                  <div className="line line-v2 wow fadeIn" data-wow-delay="0.2s" />
                  {/*Section description*/}
                  <p className="text-letf w-responsive mx-auto my-1">
                   FBA is a Feedback analysis system which have many intrasting feature. Some key feature are here :</p>
                   <p className="text-left w-responsive mx-auto my-1">- FBA Rate is key to this application. This Rating calculation is based on the on FBA request that the user given response and on the basis of that response, we are calculating the FBA rating.</p>
                   <p className="text-left w-responsive mx-auto my-1">-The FBA Application understands our behavior and psychology in front of society, friends, roommates, office etc.   </p>
                   <p className="text-left w-responsive mx-auto my-1">-The FBA analysis is a core part of this app which will calculate the FBA rate and visualize in Graph & Bars </p>
                   <p className="text-left w-responsive mx-auto my-1">-The FBA analysis is a core part of this app which will calculate the FBA rate and visualize in Graph & Bars </p>
                   <p className="text-left w-responsive mx-auto my-1">-The FBA analysis will help to find last 6 months FBA rating and can see the imporvemnt area of any behavior or psychology</p>
                   <p className="text-left w-responsive mx-auto my-1">-The FBA analysis will help find the every Question reated rate which you got while user response onf your FBA form it will show in dashboard FBA Rating Bar</p>
                  <p className="text-left w-responsive mx-auto my-2">-There is one standard feedback form which prepared with the help of india top psychology doctor. </p>
                  <p className="text-left w-responsive mx-auto my-1">-So they give 5 main key for find the human behaviore or we can get more about of that person by this 5 key.</p>
                  <p className="text-center w-responsive mx-auto my-1">-Emotionality</p>
                  <p className="text-center w-responsive mx-auto my-1">-Conscientiousness </p>
                  <p className="text-center w-responsive mx-auto my-1"> -Extraversion</p>
                  <p className="text-center w-responsive mx-auto my-1"> -Agreeableness</p>
                  <p className="text-center w-responsive mx-auto my-1"> -Neuroticism</p>
 
                  <p className="text-left w-responsive mx-auto my-3">
                  I have done lots of R&D on this topic and consult with top psychology doctor and prepare this 10 Question. One question mark max is 10 and min is 2, and if response user is not aware about the question ans for that request user then he can select "Not Aware" and the question will get ignored for his FBA Rate calculation
                  </p>
                  <p className="text-center w-responsive mx-auto my-1">- Very Poor -> 2 Mark</p>
                  <p className="text-center w-responsive mx-auto my-1">- Poor -> 4 Mark</p>
                  <p className="text-center w-responsive mx-auto my-1">- Average -> 6 Mark</p>
                  <p className="text-center w-responsive mx-auto my-1">- Good -> 8 Mark</p>
                  <p className="text-center w-responsive mx-auto my-1">- Excellent -> 10 Mark</p>

                  <p className="text-center w-responsive mx-auto my-1">
                  "Not Aware Option" -> T3his option request or feedback user can select if he is not aware about or sure about the Question. This option will not will get ignore from calculation of FBA Rate. It means that Question will not be part of FBA calculation
                    </p>

                    <p className="text-left w-responsive mx-auto my-1">
                    Dashboard : There are two main component which shows the analysis on your FBA request(The FBA form which you shared for feedback)
                    </p>
                    <p className="text-left w-responsive mx-auto my-3">- FBA Rating graph for last months progress</p>
                    <p className="text-left w-responsive mx-auto my-3">Each Question how much FBA response(User who submmitted the response on FBA Request) or mark given in each feedback and till date what is the avarage of the Question.</p>

                  <p className="text-left w-responsive mx-auto my-3">FBA-Profile : FBA profile is for showing the overall response on FBA request and as a user how much response given to other user FBA</p>
                  <p className="text-left w-responsive mx-auto my-1">
                    The FBA commnet area which will show all comment while user submmitted response on your FBA request.
                  </p>
                  <p className="text-left w-responsive mx-auto my-1">
                    You can activate and Deactivate the FBA form which will help for if case if you dont not want to anyone give response on your FBA then you can deactivate and next day if you want to activate then you can so then next day user can give response on your FBA
                  </p>
                  


                </section>
                {/*/Section: Main portfolio*/}
              </div>
            </div>
            {/*/Third container*/}
            {/*Streak*/}
            <div className="streak streak-photo streak-md" style={{ backgroundImage: 'url("https://mdbootstrap.com/img/Photos/Horizontal/City/12-col/img%20%2822%29.jpg")' }}>
              <div className="mask flex-center rgba-stylish-strong">
                <div className="white-text smooth-scroll wow fadeIn" data-wow-delay="0.2s">
                  <h3 className="text-center h3-responsive mb-5"><i className="fas fa-quote-left" aria-hidden="true" /> Ruler of own destiny.
                          <i className="fas fa-quote-right" aria-hidden="true" /></h3>
                  <p align='center'> We tend to forget that we’re the ones responsible for our
                  actions and it is these actions which pave our destinies.
                  One of the Sanskrit shlokas meaning “I control my destiny”
                  reminds us to take things on our hands
                        </p>
                  <h5 className="text-center font-italic wow fadeIn" data-wow-delay="0.2s">~ Bhanu</h5>
                </div>
              </div>
            </div>
            {/*/Streak*/}
            {/*Fourth container*/}
            <div className="container">
              {/* Contact */}
              <section id="contact" className="section mb-4">
                {/*Section heading*/}
                <h1 className="text-center text-uppercase font-weight-bold mt-5 pt-4 mb-3 wow fadeIn" data-wow-delay="0.2s">Contact
                        me</h1>
                {/*Section description*/}
                <p className="text-center  text-uppercase font-weight-bold  wow fadeIn" data-wow-delay="0.2s">to get more
                        information</p>
                <div className="line wow fadeIn" data-wow-delay="0.2s" />
                {/*Section sescription*/}
                <p className="text-center w-responsive mx-auto my-5 pt-4 pb-3 wow fadeIn"
                  data-wow-delay="0.2s">
                  Interested in volunteering?  Leave your name and contact details and we will be in touch.
                  </p>
                <div className="row wow fadeIn" data-wow-delay="0.4s">
                  {/*First column*/}
                  <div className="col-md-8 mb-5">
                    <form>
                      {/*First row*/}
                      <div className="row">
                        {/*First column*/}
                        <div className="col-md-6">
                          <div className="md-form mb-0">
                            <input type="text" id="form41" className="form-control" />
                            <label htmlFor="form41" className>Your name</label>
                          </div>
                        </div>
                        {/*Second column*/}
                        <div className="col-md-6">
                          <div className="md-form mb-0">
                            <input type="text" id="form52" className="form-control" />
                            <label htmlFor="form52" className>Your email</label>
                          </div>
                        </div>
                      </div>
                      {/*/.First row*/}
                      {/*Second row*/}
                      <div className="row">
                        <div className="col-md-12">
                          <div className="md-form mb-0">
                            <input type="text" id="form51" className="form-control" />
                            <label htmlFor="form51" className>Subject</label>
                          </div>
                        </div>
                      </div>
                      {/*/Second row*/}
                      {/*Third row*/}
                      <div className="row">
                        {/*First column*/}
                        <div className="col-md-12">
                          <div className="md-form mb-0">
                            <textarea type="text" id="form76" className="md-textarea form-control" rows={3} defaultValue={""} />
                            <label htmlFor="form76">Your message</label>
                          </div>
                        </div>
                      </div>
                      {/*/.Third row*/}
                    </form>
                    <div className="text-center text-md-left mt-4">
                      <a className="btn btn-outline-black"><strong>Send</strong></a>
                    </div>
                  </div>
                  {/*.First column*/}
                  {/*Second column*/}
                  <div className="col-md-4">
                    <ul className="contact-icons list-unstyled text-center">
                      <li><i className="fas fa-map-marker-alt fa-2x" />
                        <p>Gwalior MP</p>
                      </li>
                      <li><i className="fas fa-phone fa-2x" />
                        <p>+91 9039404059</p>
                      </li>
                      <li><i className="fas fa-envelope fa-2x" />
                        <p>fbasys2020@gamil.com</p>
                      </li>
                    </ul>
                  </div>
                  {/*.Second column*/}
                </div>
              </section>
              {/*/Section: Contact v.2*/}
            </div>
            {/*/Fourth container*/}
          </main>

         
          {/*/Main layout*/}
          {/* Scrollspy */}
          <div className="dotted-scrollspy clearfix d-none d-sm-block">
            <ul className="nav smooth-scroll flex-column">
              <li className="nav-item"><a className="nav-link" href="#home"><span /></a></li>
              <li className="nav-item"><a className="nav-link" href="#about"><span /></a></li>
              <li className="nav-item"><a className="nav-link" href="#services"><span /></a></li>
              <li className="nav-item"><a className="nav-link" href="#portfolio"><span /></a></li>
              <li className="nav-item"><a className="nav-link" href="#contact"><span /></a></li>
            </ul>
          </div>

          <Footer />
        </div>
      </React.Fragment>
    );

  }
}

export default withRouter(About);