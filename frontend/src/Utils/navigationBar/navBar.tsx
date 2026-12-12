import { ModeButton } from "./handleDarkOrLightMode";
import { useState, useEffect,  type RefObject, use } from "react";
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
  let is_logged_in = localStorage.getItem("is_logged_in");

  const user_udate_handler = () => {
    is_logged_in = localStorage.getItem("is_logged_in");
  }

  useEffect(() => {
    /*check if user isn't already saved */
    user_udate_handler();

    window.addEventListener("user_updated", user_udate_handler);
    return () => window.removeEventListener("user_updated", user_udate_handler);
  }, []);

  if (is_logged_in === "true") {
      const profile_picture = localStorage.getItem("profile_picture");
      return(
        <img className="rounded w-12 h-12 m-1 ring-2" onClick={() => {reroute("/account", navigate)}} src={profile_picture || "https://anatomy.app/media/full-skeleton-6652"}>
        </img>
      )
    }
    else{
      return(
        <button onClick={() => {reroute("/login", navigate)}} 
        className="bg-base hover:bg-base-hover text-white font-bold 
        px-4 rounded w-32 h-12" type="button">
            Přihlásit se!
        </button>
      )
    }
  
}