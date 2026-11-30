import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { composeError } from '../Utils/Connection/handleError.tsx';
import './form.css'
import { BASE_URL } from "../Utils/Connection/axios_instance.tsx";
import { EmailField, PasswordField, useInputsHooks } from '../Utils/UsernameInputs.tsx';
import { ModeButton } from '../Utils/handleDarkOrLightMode.tsx';

const Login: React.FC = () => {
  const form = useInputsHooks();
  const {password, email, passwordError, emailError} = form;
  const [emailResetPassword, setEmailResetPassword] = useState<null | string>(null);
  const [emailResetPasswordError, setEmailResetPasswordError] = useState<null | string>(null);
  const [emailResetPasswordMessage, setEmailResetPasswordMessage] = useState<null | string>(null);
  const [emailResetPasswordLoading, setEmailResetPasswordLoading] = useState<true | false>(false)
  const [error, setError] = useState<null | string>(null);
  const [user, setUser] = useState<string>("");
  const [loading, setLoading] = useState<true | false>(false)
  const navigate = useNavigate();
  
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
<<<<<<< HEAD:frontend/src/Login/register.tsx
    setLoading(true);
    axios.get('http://localhost:8000/login', {
      auth: {
        username: `${username}`,
        password: `${password}`
      }
      })
      .then(response => {
=======
    if (passwordError === null && emailError === null) {
      setLoading(true);
      try {
        const response = await axios.get(BASE_URL + '/login', {
          auth: {
            username: `${email}`,
            password: `${password}`
          }
        })
        
>>>>>>> frontend:frontend/src/Form/login.tsx
        setUser(response.data);
        setLoading(false);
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

  const rerouteToCreateAccount = () => {
    try {
      navigate('/create_account');
    } catch (error) {
      // Optionally handle navigation errors here, e.g., log or set an error state
      console.error("Navigation error:", error);
    }
  }
  
  
  return (
    <div className="absolute top-0 left-0 bg-background w-screen min-h-screen">
      <div className="mt-[10vh] mx-auto container bg-background-400 text-text-base">
        <h1 className="text-h1 font-extrabold text-center mb-5 text-color-h1">Přihlas se do Zápisků!</h1>
        <p className="my-4">Use default user for development: <span className="font-bold">admin</span> and password: <span className="font-bold">password</span></p>
        <form onSubmit={handleSubmit} autoComplete="on">
          
          <EmailField form={form} />

          <PasswordField form={form} hideInstructions={true} />

          {/*handling request status and response */}
          {loading && <span className="text-green-600 italic pt-2">loading</span>}
          {error && <p className="error pt-4">{error}</p>}
          <div>{user && <p className="pt-2">"Response: "{user}</p>}</div>
          
          <button className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-full" type="submit">
            Přihlásit se
          </button>
        </form>

        <form onSubmit={filterEmail} autoComplete="on">
          <div id="button-container">
            <button onClick={rerouteToCreateAccount} className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-1/2" type="button">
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
              className="m-2 ring-2 focus:ring-base-h dark:ring-neutral-200 my-4"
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
      
      <ModeButton />

    </div>
  );
};

export default Login;