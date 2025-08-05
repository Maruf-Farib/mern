// src/Register.jsx
import React, { useState } from "react";
import firebase from "firebase/app";
import "firebase/auth";
import "../../firebase-config";
import { useHistory } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const history = useHistory();

  const register = async (e) => {
    e.preventDefault();
    try {
      await firebase.auth().createUserWithEmailAndPassword(email, password);
      alert("Registered successfully");
      history.push("/list");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
  <div className="containerss">
    <form
      onSubmit={register}
      className="form"
    >
      <h2 className="form-title">Create Account</h2>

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
        className="btnnn">
        Register
      </button>
    </form>
  </div>
);
}

export default Register;
