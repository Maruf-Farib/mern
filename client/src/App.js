import React, { Component } from "react";
import { BrowserRouter as Router, Link, Route, Switch } from "react-router-dom";
import List from "./components/List";
import Edit from "./components/Edit";
import Create from "./components/Create";
import Login from "./components/Auth/login";
import Register from "./components/Auth/register";


class App extends Component {
  render() {
    return (
      <>
        <Router>
          <Switch>
            <Route path="/" exact component={Create} />
            <Route path="/list" component={List} />
            <Route path="/edit/:id" component={Edit} />
            <Route path="/login" component={Login} />
            <Route path="/register" component={Register} />
          </Switch>
        </Router>
      </>
    );
  }
}

export default App;
