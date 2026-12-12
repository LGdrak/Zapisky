import './home.css';
import NavBar from '../Utils/navigationBar/navBar';
import MaterialPreview from '../material/materialPreview';
import { SearchBar } from '../Utils/navigationBar/navBar';
import Footer from './footer.tsx';

const Home = () => {

    return(
        <div className="absolute top-0 left-0 bg-background w-screen min-h-screen text-text-base" id="home">
            <NavBar />

            <div className='flex flex-col gap-8 bg-linear-to-br from-gradient-blue via-background via-50% to-background mt-10'>
                <div>
                    <h1 className='text-center text-text-base text-6xl mt-25'
                    >Najdi všechny <span className='text-base-h'>Zápisky</span>.</h1>
                    <p className='w-[60%] ml-[25%] m-4 text-xl text-text-base'>Materiály z hodin, rozbory knih k maturitě, kartičky na procvičování a další materiály jsou zde ke stažení.<span className='text-base-h m-4'>Zadarmo!</span></p>
                </div>

                <div className='flex flex-col justify-center w-[40%] mx-auto'>
                    <p className=' m-4 text-xl text-text-base text-center'>Nahrávej materiály, pomůžeš tím všem na stránce:</p>
                    <div className='mx-auto'>
                        <button
                        className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-42">
                            Nahrát materiál
                        </button>
                    </div>
                </div>

            <div>
                <p className=' m-4 text-xl text-text-base text-center'>Vyhledej si co potřebješ:</p>
                <div className='ml-[29%] w-full'>
                    <SearchBar />
                </div>
            </div>

            </div>
            

            <PreviewTemplate title="Nové"/>

            <PreviewTemplate title="Nejlépe hodnocené" />

            <Footer />
            
        </div>
    )
}

const PreviewRow = () =>{
    return(
        <div className='flex gap-3'>
            <MaterialPreview />
            <MaterialPreview />
            <MaterialPreview />
        </div>
    )
}

const PreviewTemplate = ({ title }: { title: string }) => {
    return(
        <div className='p-8 mx-40 my-8 flex flex-col justify-evenly bg-background-400 card'>
            <h2 className='text-4xl mb-4'>{title}</h2>
            <div className='flex flex-col gap-3 mb-4'>
                <PreviewRow />
                <PreviewRow />
            </div>
            <div className='flex justify-center'>
                <button className="bg-base hover:bg-base-hover text-white font-bold py-2 px-4 rounded w-40" type="button">
                    Načíst více
                </button>
            </div>
        </div>
    )
}

export default Home;