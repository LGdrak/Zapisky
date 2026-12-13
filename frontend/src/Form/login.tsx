import React, { useState } from "react";
import axios from "axios";
import { reroute } from "../Utils/reroute.tsx";
import { useNavigate } from 'react-router-dom';
import { composeError } from '../Utils/Connection/handleError.tsx';
import './form.css'
import { BASE_URL } from "../Utils/Connection/axios_instance.tsx";
import { EmailField, PasswordField, useInputsHooks } from '../Utils/UsernameInputs.tsx';
import NavBar from '../Utils/navigationBar/navBar.tsx';

const Login: React.FC = () => {
  const form = useInputsHooks();
  const {password, email, passwordError, emailError} = form;
  const [emailResetPassword, setEmailResetPassword] = useState<null | string>(null);
  const [emailResetPasswordError, setEmailResetPasswordError] = useState<null | string>(null);
  const [emailResetPasswordMessage, setEmailResetPasswordMessage] = useState<null | string>(null);
  const [emailResetPasswordLoading, setEmailResetPasswordLoading] = useState<true | false>(false)
  const [error, setError] = useState<null | string>(null);
  const [loading, setLoading] = useState<true | false>(false)
  const navigate = useNavigate();
  
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (passwordError === null && emailError === null) {
      setLoading(true);
      try {
        
        const response = await axios.get(BASE_URL + '/login', {
          auth: {
            username: `${email}`,
            password: `${password}`
          }
        })
        
        const data = response.data;
        /*
        mock data

       const data = {
        id: email,
        password: password,
        theme: "dark",
        "profile_picture": "https://lh3.googleusercontent.com/a/ACg8ocL7244AEbMwcUOYoUzGSOeU-hfoiWf7hqKWNaNAEyUTWP0ap3w=s288-c-no"
       }
       */
        setLoading(false);

        localStorage.setItem("id", data.id || "undefined");
        localStorage.setItem("password", data.password || "undefined");
        localStorage.setItem("theme", data.theme || "light");
        localStorage.setItem("profile_picture", data.profile_picture || "https://imgs.search.brave.com/wZT_YREyZAn5aBunhCzcEvOa64N74R1KcR153fEA4W4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA5LzEwLzgyLzI3/LzM2MF9GXzkxMDgy/MjcyOV8ybnM0c1hx/eksyQW5QRFdra0lM/WWFtZDNBN2FpT3BV/TS5qcGc");
        localStorage.setItem("is_logged_in", "true");

        const user_updated = new CustomEvent("user_updated");

        window.dispatchEvent(user_updated);

        reroute("/", navigate);

        } 
      catch (error) {
        if (error instanceof Error){
          if (error instanceof Error){
            const err = composeError(error)
            if (err instanceof Error){
              setError(err.message);
            }
          }
        }

        setLoading(false);
      }
    } else {
      setError("Formulář není vyplněn správně.")
    }
  };

  const handlePasswordRefresh = async () => {

    setEmailResetPasswordError("");
    setEmailResetPasswordLoading(true);
    try {
      const response = await axios.get(BASE_URL + '/users', {
      params: {
        email: `${email}`
      }
      })
      
        setEmailResetPasswordMessage(response.data);
        setEmailResetPasswordLoading(false);
      } 
    catch (error) {
      if (error instanceof Error){
        if (error instanceof Error){
          const err = composeError(error)
          if (err instanceof Error){
            setEmailResetPasswordError(err.message);
          }
        }
      }

      setEmailResetPasswordLoading(false);
    }
  
    };

  const filterEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailResetPassword === null){
      setEmailResetPassword('');
      return;
    }

    const emailCheck = /^.+@.+\..+$/g;

    if (emailCheck.test(emailResetPassword)){
      handlePasswordRefresh();
    } 
    else{
      setEmailResetPasswordError("Použijte validní email.");
    }
  }  
  
  return (
    <div className="absolute top-0 left-0 bg-linear-to-br from-gradient-blue via-background via-40% to-background w-screen min-h-screen">
      <div className="mt-[10vh] mx-auto container bg-background-400 text-text-base">
        <h1 className="text-h1 font-extrabold text-center mb-5 text-color-h1">Přihlas se do Zápisků!</h1>
        <p className="my-4">Use default user for development: <span className="font-bold">admin</span> and password: <span className="font-bold">password</span></p>
        <form onSubmit={(e) => {handleSubmit(e)}} autoComplete="on">
          
          <EmailField form={form} />

          <PasswordField form={form} hideInstructions={true} />

          {/*handling request status and response */}
          {loading && <span className="text-green-600 italic pt-2">loading</span>}
          {error && <p className="error pt-4">{error}</p>}
          
          <button className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-full" type="submit">
            Přihlásit se
          </button>
        </form>

        <form onSubmit={filterEmail} autoComplete="on">
          <div id="button-container">
            <button onClick={() => {reroute('/login/create_account', navigate)}} className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-1/2" type="button">
              Vytvořit nový účet
            </button>
            <button className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-1/2" type="submit">
              Obnovit heslo
            </button>
          </div>
          {(emailResetPassword || emailResetPassword === "") && 
          <div>
            <p>Napište email na který bude posláno nové heslo</p>
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              maxLength={20}
              className="m-2 ring-2 focus:ring-base-h ring-input-outline my-4"
              type="email"
              value={emailResetPassword}
              onChange={(e) => setEmailResetPassword(e.target.value)}
              autoComplete="email"
              required
            />
          </div>}
        </form>

          {/*handling request status and response */}
          {emailResetPasswordLoading && <span className="text-green-600 italic pt-2">loading</span>}
          {emailResetPasswordError && <p className="error pt-4">{emailResetPasswordError}</p>}
          {emailResetPasswordMessage && 
          <div>
            <p className="pt-2">"Email poslán na email: "{emailResetPassword}</p>
            <p className="pt-2">"Odpověď serveru: "{emailResetPasswordMessage}</p>
          </div>}

      </div>
      
      <NavBar />

    </div>
  );
};

export default Login;