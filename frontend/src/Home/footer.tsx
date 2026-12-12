const Footer = () => {
    return(
        <div className="w-screen bg-background-bar text-text-base ring-2 ring-bar-outline p-2
        flex gap-4 justify-around align-middle">
            <p className="w-[30%] m-4 text-text-base">Tato stránka byla vytvořena maturujícími gymnazisty z Lanškrouna pro stejné maturanty a všechny studenty kteří přijdou po nich.</p>
            <a className="m-4 mt-10 text-base text-2xl hover:text-base-hover underline hover:no-underline" href="/about">O nás</a>
            <p className="w-[30%] m-4 text-text-base">Ani tak jako penězi přispějete na tuto stránku nahráváním materiálů a rozšiřováním povědomí o ní.</p>
        </div>
    )
}

export default Footer