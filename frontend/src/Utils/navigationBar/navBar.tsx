import { ModeButton } from "./handleDarkOrLightMode";
import { useState, type RefObject } from "react";
import { reroute } from '../reroute';
import { useNavigate } from "react-router-dom";
import useOutsideClick from "../HandleOutsideClick";
import Logo from "../../components/icons/ZapiskyLogo";


const NavBar = () => {
    return(
        <div className="fixed top-0 left-0 w-screen h-18 bg-background-bar text-text-base ring-2 ring-bar-outline p-2
        flex justify-between
        ">

            <SearchBar />

            /*add outline*/

            <Logo className="text-base text-xl"/>

            <div className="flex justify-end mr-4">
              <Menu />
              <AccountBtn />
            </div>

        </div>
    )
}

export default NavBar;

export const Menu = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpen = () => {
    setOpen(!open);
  };

  const handleClickOutside = () => {
    setOpen(false);
  };

  const ref = useOutsideClick(handleClickOutside)

  return (
    <div ref={ref as unknown as RefObject<HTMLDivElement>} className="bg-background-bar">
      <button onClick={handleOpen}
      className="bg-base hover:bg-base-hover text-white font-bold 
            px-4 rounded w-22 h-12" type="button">MENU</button>
      {open ? 
      <div className="flex flex-col bg-background-bar absolute">

        <button onClick={() => {reroute("/", navigate)}} 
            className="bg-base hover:bg-base-hover text-white font-bold 
            px-4 rounded w-32 h-12" type="button">
                Domů
        </button>

        <ModeButton />
      </div> : ""}
    </div>
  );


};

export const SearchBar = () => {
  return(
    <input
        id="username"
        maxLength={40}
        className="m-2 w-2/5 h-8 mb-4 mr-4 ring-2 focus:ring-base-h ring-input-outline"
        type="text"
        value={"Work in progress..."}
        autoComplete="username"
        required
    />
  )
}

export const AccountBtn = () => {
  const navigate = useNavigate();
  
  return(
    <button onClick={() => {reroute("/login", navigate)}} 
    className="bg-base hover:bg-base-hover text-white font-bold 
    px-4 rounded w-32 h-12" type="button">
        Přihlásit se!
    </button>
  )
}