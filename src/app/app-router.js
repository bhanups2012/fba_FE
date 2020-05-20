import React, { Component } from 'react'
import { Route, Switch, Redirect, BrowserRouter } from 'react-router-dom'
import FirstLandingPage from './admin/component/firstLandingPage';
import LoginPage from './admin/account/login/login';
import BlogComponent from './admin/component/blogs/blog.component';
import About from './admin/component/about';
import Dashboard from './admin/account/user/component/dashboard/dashboard';
import FBA from './admin/account/user/component/FBA/fba-form';
import FbaProfile from './admin/account/user/component/FBA/fba-profile'
import UserProfile from './admin/account/user/component/userProfile/userProfile'
import { history } from '../store'
import { ConnectedRouter } from 'connected-react-router'

export const UserType = {
    SUPER_ADMIN:'SUPER_ADMIN',
    ADMIN:'ADMIN'
}

function getUserHome(user){
    if(user && user["authorities"][0].authority === UserType.ADMIN ){
        return (<Dashboard user={user}/>);
    }else {
        return(<FirstLandingPage user={user}/>)
    }
}

const withSearch = (WrappedComponent) => {
    return class extends Component {
        render() {
            return <WrappedComponent locationSearch={window.location.search} {...this.props} />
        }
    }
}

function ProtectedRoute({component:Component, user, ...rest}){
    return (
        <Route
            {...rest}
            render={props => (
                <Component {...props} />
            )}
        />
    )
}

export const AppRouter = ({user}) => {
    return (
        <ConnectedRouter history={history}>
            <Switch>
                 
                <Route>
                    <Route exact path="/"  component={()=>getUserHome(user)} />
                    <Route exact path="/index.html"  component={()=>getUserHome(user)} />
                    <Route  path="/about" component={()=> <About user={user}/>} />         
                    <Route  path="/blogs" component={()=> <BlogComponent user={user}/>} />
                    { user !== undefined && !user && <Redirect to='/login' /> }
                    <Route exact path="/login" component={()=> <LoginPage user={user} />}/>
                    <ProtectedRoute path={"/fba/:name/:id"} component={FBA} />
                    <ProtectedRoute exact path="/updateProfile" component={()=> <UserProfile user={user} />} />                    
                    <ProtectedRoute exact path="/FbaProfile" component={()=> <FbaProfile user={user} />} />
                    {/* <Route exact path="/FbaProfile/{}" component={()=> <FbaProfile user={user} />} /> */}
                </Route>
                
            </Switch>
            </ConnectedRouter>
    )

}


