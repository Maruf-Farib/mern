// src/Login.jsx
// import React, { useState } from "react";
// import { auth } from "../firebase-config";
// import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import firebase from "firebase/app";
import "firebase/auth";
import "../../firebase-config";
import { useHistory } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const history = useHistory();

  const login = async (e) => {
    e.preventDefault();
    try {
      await firebase.auth().signInWithEmailAndPassword(email, password);
      alert("Logged in successfully");
      history.push("/list"); 
    } catch (error) {
      alert(error.message);
    }
  };

  return (
  <div className="containerss">
    <form
      onSubmit={login}
      className="form"
    >
      <h2 className="form-title">Welcome Back</h2>

      <input
        type="email"
        placeholder="Email"
        required
        onChange={(e) => setEmail(e.target.value)}
        className="input purple-focus"
      />

      <input
        type="password"
        placeholder="Password"
        required
        onChange={(e) => setPassword(e.target.value)}
        className="input pink-focus"
      />

      <button
        type="submit"
        className="btnnn"
      >
        Login
      </button>
    </form>
  </div>
);

}

export default Login;
