import { ModeButton } from "./handleDarkOrLightMode";
import { useState, useEffect,  type RefObject, use } from "react";
import { reroute } from '../reroute';
import { useNavigate } from "react-router-dom";
import useOutsideClick from "../HandleOutsideClick";
import Logo from "../../components/icons/ZapiskyLogo.tsx";
import Button from "../button";

const NavBar = () => {
  const navigate = useNavigate();

    return(
        <div className="fixed z-30 top-0 left-0 w-screen h-18 bg-background-bar text-text-base ring-2 ring-bar-outline p-2
        flex justify-between
        ">

            <SearchBar />

            <div onClick={() => {reroute("/", navigate)}}   className="relative -top-0.5 hover:cursor-pointer bg-background-logo rounded-full h-15 w-15 ring-2 ring-black flex justify-center items-center">
              <Logo className="text-base text-l -mt-1 ml-1" />
            </div>

            <div className="flex justify-end mr-4">
              <Menu />
              <AccountBtn disapear_on_small_screens={true} />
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
    <div ref={ref as unknown as RefObject<HTMLDivElement>} className="relative bg-background-bar">
      <Button text="MENU" on_click={handleOpen} styles="w-22 h-12" />
      {open ? 
      <div className="flex flex-col gap-1 bg-background-bar absolute right-0 top-15">

        <Button text="Domů" on_click={() => {reroute("/", navigate)}}  />
        
        <Button text="O nás" on_click={() => {reroute("/about", navigate)}}  />

        <Button text="Vyhledávání" on_click={() => {reroute("/search", navigate)}}  />

        <Button text="Nahraj zápisek" styles="w-32 h-14 text-sm/4.5" on_click={() => {reroute("/create_material", navigate)}}  />

        <ModeButton />

        <LogOutBtn />
      </div> : ""}
    </div>
  );


};

export const SearchBar = () => {
  return(
    <input
        id="username"
        maxLength={40}
        className="m-2 w-2/5 h-8 mb-4 mr-4 mt-3 ring-2 focus:ring-base-h ring-input-outline"
        type="text"
        value={"Work in progress..."}
        autoComplete="username"
        required
    />
  )
}

export const AccountBtn = ({ disapear_on_small_screens=false } : { disapear_on_small_screens?: Boolean }) => {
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
        <img className="rounded w-12 h-12 m-1 ring-2" onClick={() => {reroute("/account", navigate)}} src={profile_picture || "https://imgs.search.brave.com/wZT_YREyZAn5aBunhCzcEvOa64N74R1KcR153fEA4W4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA5LzEwLzgyLzI3/LzM2MF9GXzkxMDgy/MjcyOV8ybnM0c1hx/eksyQW5QRFdra0lM/WWFtZDNBN2FpT3BV/TS5qcGc"}>
        </img>
      )
    }
    else{
      return(
        <Button text="Přihlásit se!" on_click={() => {reroute("/login", navigate)}} styles={disapear_on_small_screens ? "max-sm:hidden" : "w-32 h-12"} />
      )
    }
  
}

export const LogOutBtn = () => {
  const navigate = useNavigate();

  const log_out = () => {
    localStorage.setItem("id", "undefined");
    localStorage.setItem("password", "undefined");
    localStorage.setItem("theme", "undefined");
    localStorage.setItem("profile_picture", "undefined");
    localStorage.setItem("is_logged_in", "false");

    const user_updated = new CustomEvent("user_updated");

    window.dispatchEvent(user_updated);

    reroute("/" , navigate)
  }

  if (localStorage.getItem("is_logged_in") === "true"){
    return(
      <Button text="Odhlásit se" on_click={log_out} styles="w-32 h-12 hover:bg-error-color" />
    )
  }
  else{
    return(
      <AccountBtn />
    )
  }
  
}