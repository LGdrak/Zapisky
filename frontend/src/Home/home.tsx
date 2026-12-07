import './home.css';
import NavBar from '../Utils/navigationBar/navBar';
import MaterialPreview from '../material/materialPreview';

const Home = () => {

    return(
        <div className="absolute top-0 left-0 bg-background w-screen min-h-screen text-text-base" id="home">
            <NavBar />

            <h1 className='text-center text-6xl mt-25'
            >Vítejte!</h1>

            <PreviewTemplate title="New"/>
            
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
        <div className='p-4 mx-40 my-8 flex flex-col justify-evenly'>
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