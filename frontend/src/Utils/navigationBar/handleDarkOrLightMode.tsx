import { useState } from "react";

export const ModeButton = () => {
    const [mode, setMode] = useState<string>("tmavý");

    const handleClick = () => {
        const isDarkModeActive = document.body.classList.toggle('dark');

        /*sets the button text for light/dark mode*/
        if (isDarkModeActive){
            setMode("světlý");
        }
        else{
            setMode("tmavý");
        }
    }

    return(
            <button
            className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-32"
            onClick={handleClick}>
            {`${mode.charAt(0).toUpperCase() + mode.slice(1)} režim`}</button>
    )
};