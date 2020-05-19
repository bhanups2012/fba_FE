import React, { Component } from "react";
import { withRouter } from "react-router";
import Header from '../account/header/header';
import Footer from './footer'
import myPic from './img/myPic.jpg';

import './about.css'
class AboutProduct extends Component {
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
                  <h1 className="text-center white-text text-uppercase font-weight-bold mt-5 mb-3 mt-4 wow fadeIn" data-wow-delay="0.2s">
                      About Product - FBA (Feedback analysis) </h1>
                  {/*Section description*/}
                  <p className="text-center white-text text-uppercase font-weight-bold  wow fadeIn" data-wow-delay="0.2s">
                          All About FBA </p>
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
                      <p className="grey-text mb-4" align="justify">The FBA is a automated system which will analyse the feedback based on the when response user submit the feedback of the request user.
                       
                       </p>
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
                  <p className="text-center w-responsive mx-auto my-5">
                    1). The Rice Exchange digital platform brings transparency,
                    efficiency and security to the global rice        trade.
                    Sustainability is at the heart of what we do. The functionality of the Rice Exchange
                    platform allows buyers to search for rice producers that have been awarded verifiable
                    sustainable certifications. This gives rice buyers the certainty that they are
                    purchasing sustainably produced rice. In turn this allows sustainable producers to
                    charge a premium for their product.Rice Exchange is a member of the Sustainable Rice
                    Platform (SRP) and works with it to raise the profile of sustainably produced rice.
                    The SRP was convened in 2011 by the UN Environment Programed and the International
                    Rice Research Institute, together with partners from public and private sectors and
                    civil society groups to create a standard for sustainably-produced rice
                      </p>
                  <p className="text-center w-responsive mx-auto my-5">
                    2).	ALM system is developing for handling the Overall Risk management in bank and other one is for analysis.
                    •	The BASEL committee which handle the world banks standard and Rule in bank. This Committee has changed the set of rule and standard. So banks also need to implement set of rule and standard. We are design a system which will provide this solution.
                    •	The bank has so many risks while deal with bank instruments like Loan, Stock, funds etc. So as Per Basel all bank need to implement a risks management system will take care the bank assets and liabilities.
                    •	The system will be responsible for handling the bank risks and analysis.
                    •	ALM is big concept of commerce where they deal with bank all instrument’s and bank
                    financial condition and monitored the bank assets. Like balance sheet , loans, mortgage, banks assets,
                    mutual funds, Stock investment etc
                    </p>
                  <p className="text-center w-responsive mx-auto my-5">
                    3). •	HighQ Collaborate allows teams to work more efficiently, individuals to be more productive and organization’s to unify internal and external collaboration in one secure space that can be accessed from anywhere and from any device
                    •	Collaborate basically works for secure file management and operations on file server.
                    •	This products is mainly used for Legal and low firms and banking sector also.
                    •	User can create own site and on that site they can share related data for business process.
                    •	Furthermore, the products are updated by us from time to time to take care of regulatory changes
                  </p>
                  <p className="text-center w-responsive mx-auto my-5">
                  4). •	SECRT project is design for secretarial work carried out in software. All over work of secretary in company is done by this software. SECRT project client are big MNC.
                    •	This is software is Built in intelligence / flexibility and End to end solution (from agenda to register.
                    •	Software product that provide holistic solutions to the challenges faced by the Company Secretary (KMP or practicing) in an efficient and organized fashion Comprehensive report system provides
                    •	This web application provides holistic solutions to the challenges faced by the Company Secretary in an efficient and organized fashion.
                    •	These products ensure that the Secretarial functions are process driven and automated without having to worry about data integrity.
                    •	 Furthermore, the products are updated by us from time to time to take care of regulatory changes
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
                        <p>Pune Near Pimpri</p>
                      </li>
                      <li><i className="fas fa-phone fa-2x" />
                        <p>+91 9039404059</p>
                      </li>
                      <li><i className="fas fa-envelope fa-2x" />
                        <p>CRB@gamil.com</p>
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

export default withRouter(AboutProduct);
