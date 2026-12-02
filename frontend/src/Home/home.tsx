import './home.css';
import { ModeButton } from '../Utils/handleDarkOrLightMode';
import { reroute } from '../Utils/reroute';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return(
        <div id="home">
            <ModeButton />

            <h1 className='mx-[40%], text-9xl'
            >Welcome!</h1>
            
            <button onClick={() => {reroute("/login", navigate)}} className="bg-base hover:bg-base-hover text-white font-bold px-4 py-2 rounded w-full" type="button">
                Přihlásit se!
            </button>
        </div>
    )
}

export default Home;