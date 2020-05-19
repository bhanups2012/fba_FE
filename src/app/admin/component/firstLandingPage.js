import React, { Component } from "react";

import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from "./footer";
import Header from '../account/header/header'


class FirstLandingPage extends Component {

    render() {
        return (
            <React.Fragment> 
                <Header user={this.props.user}/>
            <div >  
                <section className="py-5">
                    <div className="container">
                        <h1>Reasons Why Feedback is Important!</h1>
                        <p className="lead">Feedback defined.</p>
                        <p> The term 'feedback' is used to describe the helpful information or criticism about prior action or behavior from an individual, communicated to another individual (or a group) who can use that information to adjust and improve current and future actions and behaviors.
                        Feedback occurs when an environment reacts to an action or behavior. For example, 'customer feedback' is the buyers' reaction to a company's products, services, or policies; and 'employee performance feedback' is the employees' reaction to feedback from their manager - the exchange of information involves both performance expected and performance exhibited.
      Who would dispute the idea that feedback is a good thing? All can benefit from feedback. Both common sense and research make it clear - feedback and opportunities to use that feedback helps to improve and enhance, whether an individual, group, business, business unit, company, or organization - and that information can be used to make better informed decisions. It also allows us to build and maintain communication with others.</p>
                    </div>
                </section>
               
                {/* Content section */}
                <section className="py-5">
                    <div className="container">
                        <h1> Feedback is a tool for continued learning</h1>
                        <p className="lead">Feedback can improve performance.</p>
                        <p>If you ask someone in your organization when feedback occurs, they will typically mention an employee survey, performance appraisal, or training evaluation. In actuality, feedback is around us all the time. Every time we speak to a person, employee, customer, vendor, etc., we communicate feedback. In actuality, it’s impossible not to give feedback.</p>
                        <p>Whether the feedback is done verbally or via a feedback survey, the person providing the feedback needs to know they have been understood (or received) and they need to know that their feedback provides some value. When conducting a survey, always explain why respondents’ feedback is important and how their feedback will be used.By asking for feedback, it can actually motivate employees to perform better. Employees like to feel valued and appreciate being asked to provide feedback that can help formulate business decisions. And feedback from client, suppliers, vendors, and stakeholders can be used to motivate to build better working relations</p>
                        <p> Invest time in asking and learning about how others experience working with your organization. Continued feedback is important across the entire organization in order to remain aligned to goals, create strategies, develop products and services improvements, improve relationships, and much more. Continued learning is the key to improving.</p>
                    </div>
                </section>
               <Footer />
               
            </div>
            </React.Fragment>
        );
    }
};

export default FirstLandingPage;
