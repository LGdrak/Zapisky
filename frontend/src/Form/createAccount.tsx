import React, { useState } from "react";
import axios from "axios";
import { reroute } from "../Utils/reroute.tsx";
import { useNavigate } from 'react-router-dom';
import './form.css'
import { composeError } from '../Utils/Connection/handleError.tsx';
import { BASE_URL } from "../Utils/Connection/axios_instance.tsx";
import { EmailField, PasswordField, UsernameField, useInputsHooks } from '../Utils/UsernameInputs.tsx';
import NavBar from '../Utils/navigationBar/navBar.tsx';

const CreateAccount: React.FC = () => {
  const form = useInputsHooks();
  const { username, usernameError, emailError, passwordAgainError, passwordError, email, password } = form;
  const [error, setError] = useState<null | string>(null);
  const [user, setUser] = useState<string>("");
  const [loading, setLoading] = useState<true | false>(false)
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if(usernameError === null && emailError === null && passwordError === null && passwordAgainError === null){
      setLoading(true);
      try {
        const response = await axios.put(BASE_URL + '/create_account', {
        params: {
          username: `${username}`,
          email: `${email}`,
          password: `${password}`
        }
        })
        
          setUser(response.data);
          setLoading(false);
          /*just a testing purpose navigate*/
          reroute("/", navigate);
          /*just a testing purpose navigate*/
        } 
      catch (error) {
        if (error instanceof Error){
          const err = composeError(error)
          if (err instanceof Error){
            setError(err.message);
          }
          /*just a testing purpose navigate*/
          reroute("/", navigate);
          /*just a testing purpose navigate*/
        }
  
        setLoading(false);
      }
    }
    else{
      setError("Formulář není vyplněn správně")
    }
  };

  
  return (
    <div className="absolute top-0 left-0 bg-linear-to-br from-gradient-blue via-background to-background w-screen min-h-screen">

      <div className="mt-[10vh] mx-auto container bg-background-400 text-text-base">

        <h1 className="text-h1 font-extrabold text-center mb-5 text-color-h1">Vytvoř si nový účet</h1>

        <form onSubmit={handleSubmit} autoComplete="on ">

          <UsernameField form={form} />

          <EmailField form={form} />

          <PasswordField form={form} />

          <PasswordField form={form} passwordAgainColumn={true} />

          {/*handling request status and response */}
          {loading && <span className="text-green-600 italic pt-2">loading</span>}
          {error && <p className="error pt-4">{error}</p>}
          <div>{user && <p className="pt-2">"Response: "{user}</p>}</div>
          
          <div>
            <button className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-full" type="submit">
              Vytvořit účet
            </button>
            <button onClick={() => {reroute("/login", navigate)}} className="bg-base hover:bg-base-hover text-white font-bold px-4 py-2 rounded w-full" type="button">
              Už mám účet a chci se přihlásit
            </button>
          </div>
        </form>

      </div>
      
      <NavBar />

    </div>
  );
};

export default CreateAccount;