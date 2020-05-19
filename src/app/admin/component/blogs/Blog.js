import React from 'react';
import './blogs.css'

export default ({
    day,
    month,
    year,
    author_thumb_url,
    headline,
    userId,
    userName,
    lagList,
    commentCount,
    summary
}) => (
        <article className="post type-post ">
            <div className="post-content">
                <div className="feedback-post-date float-left">
                    <time itemProp="datePublished">
                        <span className="day">{day}</span>
                        <span className="month">{month}</span>
                        <span className="month">{year}</span>
                    </time>
                    <img className="post-author-thumb" src={author_thumb_url} />
                </div>
                <div className="post-inner">
                    {/* BEGIN .post-header */}
                    <div className="post-header">
                        <h2 className="title" itemProp="headline">
                            <a target="_blank" href={"https://eacpds.com/" + userId + "/" + headline}>
                                {headline}
                            </a>
                        </h2>
                        {/* BEGIN .post-meta-info */}
                        <div className="post-meta-info">
                            <span className="blog-author minor-meta">
                                Posted by <span className="entry-author-link" itemProp="name">
                                    <span className="vcard author">
                                        <span className="fn">
                                            <a target="_blank" href={"https://eacpds.com/author/" + userId + "/"}
                                                title={"Posts by " + userName} rel="author">
                                                {userName}
                                            </a>
                                        </span>
                                    </span>
                                </span>
                            </span>
                            <span className="text-sep">,</span>
                            {/* Category info */}
                            <span className="blog-categories minor-meta">
                                {/* <a href="https://eacpds.com/3d-printing/"
                                    title="View all posts in 3D Printing">
                                    3D Printing
                                </a>
                                <span className="text-sep">,</span> */}
                                <span className="comment-container minor-meta">
                                    <a target="_blank" href={"https://eacpds.com/"+headline+"/#comments"} 
                                    className="comments-link" 
                                    title={"Comment on "+headline}
                                    >
                                        {commentCount} comments
                                </a>
                                </span>
                                <span className="text-sep">,</span>
                            </span>
                        </div>
                        {/* END .post-meta-info */}
                    </div>
                    <div className="feedback-post-excerpt clearfix">
                        <p>{summary}…</p>
                        <div>
                            <a target="_blank" href={"https://eacpds.com/"+headline+"/"} className="read-more">Read More</a>
                        </div>
                    </div>
                </div>
                {/* END .post-inner */}
            </div>
        </article>
    )