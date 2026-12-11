import { useState } from "react";

export const ModeButton = () => {
  const [mode, setMode] = useState<"tmavý" | "světlý">(
    document.documentElement.classList.contains("dark")
      ? "tmavý"
      : "světlý"
  );

    const handleClick = () => {
        const isDarkModeActive = document.body.classList.toggle('dark');

        /*sets the button text for light/dark mode and save the choice*/
        localStorage.setItem("theme", isDarkModeActive ? "dark" : "light");

        setMode(isDarkModeActive ? "světlý" : "tmavý");

    }

    return(
        <button
            className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-32"
            onClick={handleClick}>
            {`${mode.charAt(0).toUpperCase() + mode.slice(1)} režim`}
        </button>
    )
};

export const checkPreferedMode = () => {

    const savedTheme = localStorage.getItem("theme");

    const useDarkTheme =
        savedTheme === "dark" ||
        (savedTheme !== "light" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.body.classList.toggle("dark", useDarkTheme);

}