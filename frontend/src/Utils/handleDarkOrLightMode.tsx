import { useState } from "react";

export const ModeButton = () => {
    const [mode, setMode] = useState<string>("dark");

    const handleClick = () => {
        const isDarkModeActive = document.body.classList.toggle('dark');

        /*sets the button text for light/dark mode*/
        if (isDarkModeActive){
            setMode("light");
        }
        else{
            setMode("dark");
        }
    }

    return(
            <button
            className="absolute top-1 left-1 bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded"
            onClick={handleClick}>
            {`${mode.charAt(0).toUpperCase() + mode.slice(1)} mode`}</button>
    )
};