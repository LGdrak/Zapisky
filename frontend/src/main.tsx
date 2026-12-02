import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import Home from './Home/home.tsx';
import Login from './Form/login.tsx';
import CreateAccount from './Form/createAccount.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />

        <Route path='login'>
          <Route index element={<Login />} />
          <Route path='create_account' element={<CreateAccount />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
