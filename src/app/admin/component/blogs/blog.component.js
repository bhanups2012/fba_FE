import React, { Component } from 'react';
import Footer from '../footer'
import './blogs.css'
import Blog from './Blog';


import Header from '../../account/header/header';


class BlogComponent extends Component {

  constructor(props) {
    super(props);

  }
  render() {
    return (
      <React.Fragment>
        <Header user={this.props.user}/>
        <div id="inner-content" className="wrap mt-50">
          <div className="row">
            <div className="col-md-8 col-lg-9">
              <div id="feedback-blog-posts" className="feedback-classic feedback-blog-large clearfix" data-categories>
                <div className="first-post-wrap">{/* BEGIN .hentry */}
                  <Blog
                    day={'20'}
                    month={'04'}
                    year={'2020'}
                    author_thumb_url={'https://eacpds.com/wp-content/uploads/2017/10/kstumo.jpg'}
                    headline={'Tough 2000 Resin – Formlabs Engineering Resin for Rugged Prototyping'}
                    userId={'k-stumo'}
                    userName={'Kassie Stumo'}
                    // lagList={}
                    commentCount={'0'}
                    summary={'Formlabs is making their Tough resin even tougher – with a reformation&nbsp; – offering Tough 2000 as the more advanced 3D printing material. Formlabs and EAC will continue to sell the Tough resin until it is sold out – then it will be replaced with Tough 2000. If you’ve been using Tough resin – it'}
                  />
                   <Blog
                    day={'20'}
                    month={'04'}
                    year={'2020'}
                    author_thumb_url={'https://eacpds.com/wp-content/uploads/2017/10/kstumo.jpg'}
                    headline={'Tough 2000 Resin – Formlabs Engineering Resin for Rugged Prototyping'}
                    userId={'k-stumo'}
                    userName={'Kassie Stumo'}
                    // lagList={}
                    commentCount={'0'}
                    summary={'Formlabs is making their Tough resin even tougher – with a reformation&nbsp; – offering Tough 2000 as the more advanced 3D printing material. Formlabs and EAC will continue to sell the Tough resin until it is sold out – then it will be replaced with Tough 2000. If you’ve been using Tough resin – it'}
                  />
                   <Blog
                    day={'20'}
                    month={'04'}
                    year={'2020'}
                    author_thumb_url={'https://eacpds.com/wp-content/uploads/2017/10/kstumo.jpg'}
                    headline={'Tough 2000 Resin – Formlabs Engineering Resin for Rugged Prototyping'}
                    userId={'k-stumo'}
                    userName={'Kassie Stumo'}
                    // lagList={}
                    commentCount={'0'}
                    summary={'Formlabs is making their Tough resin even tougher – with a reformation&nbsp; – offering Tough 2000 as the more advanced 3D printing material. Formlabs and EAC will continue to sell the Tough resin until it is sold out – then it will be replaced with Tough 2000. If you’ve been using Tough resin – it'}
                  />
                  
                </div>
              </div>

            </div>
          </div>
        </div>
        <Footer />
      </React.Fragment>
    );
  }
}

export default BlogComponent