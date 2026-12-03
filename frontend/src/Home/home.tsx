import './home.css';
import NavBar from '../Utils/navigationBar/navBar';
import { reroute } from '../Utils/reroute';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return(
        <div className="absolute top-0 left-0 bg-background w-screen min-h-screen text-text-base" id="home">
            <NavBar />

            <h1 className='ml-[30vw] mt-[30vh] text-9xl'
            >Welcome!</h1>
            
            <button onClick={() => {reroute("/login", navigate)}} className="bg-base hover:bg-base-hover text-white font-bold px-4 py-2 rounded w-full" type="button">
                Přihlásit se!
            </button>
        </div>
    )
}

export default Home;