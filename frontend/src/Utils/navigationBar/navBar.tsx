import { ModeButton } from "./handleDarkOrLightMode";
import { useState } from "react";
import { reroute } from '../reroute';
import { useNavigate } from "react-router-dom";


const NavBar = () => {
    const navigate = useNavigate();

    return(
        <div className="fixed top-0 left-0 w-screen h-18 bg-background-bar ring-2 ring-bar-outline p-2
        flex justify-evenly
        ">

            <input
                id="username"
                maxLength={40}
                className="m-2 w-2/5 mb-4 mr-4 ring-2 focus:ring-base-h ring-input-outline"
                type="text"
                value={"Find anything..."}
                autoComplete="username"
                required
            />

            <div id="logo">
                Zápisky
            </div>

            <Menu />

            <button onClick={() => {reroute("/login", navigate)}} 
            className="bg-base hover:bg-base-hover text-white font-bold 
            px-4 rounded w-32 h-12" type="button">
                Přihlásit se!
            </button>

        </div>
    )
}

export default NavBar;

const Menu = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpen = () => {
    setOpen(!open);
  };

  return (
    <div className="bg-background-bar">
      <button onClick={handleOpen}
      className="bg-base hover:bg-base-hover text-white font-bold 
            px-4 rounded w-32 h-12" type="button">MENU</button>
      {open ? 
      <div className="flex flex-col bg-background-bar">

        <button onClick={() => {reroute("/", navigate)}} 
            className="bg-base hover:bg-base-hover text-white font-bold 
            px-4 rounded w-32 h-12" type="button">
                Home
        </button>

        <ModeButton />
      </div> : ""}
    </div>
  );


};
