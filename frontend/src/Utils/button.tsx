const Button = ( {text, on_click=() => null, type="button", styles="w-32 h-12"} : {text: string; on_click?: Function; type?: "submit" | "reset" | "button" | undefined; styles?: string}) => {
    return(
        <button onClick={(e) => on_click(e)} 
        className={`relative bg-base hover:bg-base-hover text-white font-bold px-4 rounded hover:ring-2 ring-black ${styles}`}
        type={type}>
            {text}
        </button>
    )
}

export default Button;