import './home.css';
import NavBar from '../Utils/navigationBar/navBar';
import MaterialPreview from '../material/materialPreview';
import { SearchBar } from '../Utils/navigationBar/navBar';
import Footer from './footer.tsx';
import { composeError } from '../Utils/Connection/handleError.tsx';
import { useEffect, useState } from 'react';
import Button from '../Utils/button.tsx';
import { useNavigate } from 'react-router-dom';
import { reroute } from '../Utils/reroute.tsx';
import axios from 'axios';
import { BASE_URL } from '../Utils/Connection/axios_instance.tsx';

const Home = () => {
    const navigate = useNavigate();

    return(
        <div className="absolute top-0 left-0 bg-background w-screen min-h-screen text-text-base" id="home">
            <NavBar />

            <div className='flex flex-col gap-8 max-sm:gap-2 bg-linear-to-br from-gradient-blue via-background via-50% to-background mt-10 max-sm:mt-3'>
                <div>
                    <h1 className='text-center text-text-base text-6xl max-sm:text-5xl mt-25'
                    >Najdi všechny <span className='text-base-h'>Zápisky</span>.</h1>
                    <p className='w-[60%] ml-[25%] max-sm:w-[80%] max-sm:ml-[10%] m-4 text-xl max-sm:text-lg text-text-base'>Materiály z hodin, rozbory knih k maturitě, kartičky na procvičování a další materiály jsou zde ke stažení.<span className='text-base-h m-4'>Zadarmo!</span></p>
                </div>

                <div className='flex flex-col justify-center w-[40%] max-sm:w-[80%] mx-auto'>
                    <p className=' m-4 text-xl text-text-base text-center'>Nahrávej materiály, pomůžeš tím všem na stránce:</p>
                    <div className='mx-auto'>
                        <Button text="Nahraj zápisek" styles="w-42 h-14 text-sm/4.5" on_click={() => {reroute("/create_material", navigate)}}  />
                    </div>
                </div>

                <div>
                    <p className=' m-4 text-xl text-text-base text-center'>Vyhledej si co potřebješ:</p>
                    <div className='ml-[29%] w-full'>
                        <SearchBar />
                    </div>
                </div>

            </div>
            
            <div className='flex flex-col justify-around items-center w-full'>
                <PreviewTemplate title="Nové"/>

                <PreviewTemplate title="Nejlépe hodnocené" />
            </div>

            <Footer />
            
        </div>
    )
}

type MaterialPreviewData = {
    title: string;
    description: string;
    user_id: string;
    profile_picture: string;
    user_score: string;
    material_score: string;
    material_link: string;
    preview_link: string;
};

type MaterialArray = {
    error: boolean;
    error_message?: string;
    materials_array?: MaterialPreviewData[];
}

const PreviewTemplate = ({ title }: { title: string }) => {

    const [fetched_materials, setFetchedMaterials] = useState<MaterialArray | undefined>(undefined);

    const get_materials_to_display = async (title: string): Promise<MaterialArray | undefined> => {
        try {
            
            const response = await axios.get<MaterialPreviewData[]>(BASE_URL + '/materialPreview/' + title, {
                params: {
                    id: fetched_materials?.materials_array?.map((material) => material.material_link)
                        .filter((link): link is string => typeof link === "string")
                }
            })

            const data: MaterialPreviewData[] = response.data;
            
/*
            const data = Array(9).fill({title: "Michal",
                description: "I do programing for life",
                user_id: "my@mail.67",
                profile_picture: "https://minecraftcup.cz/wp-content/gallery/minecraftcup-2023/thumbs/thumbs_IMG_3989.jpeg",
                user_score: "0/10",
                material_score: "1/10",
                material_link: null,
                preview_link: ""});

*/
            const result: MaterialArray = {
                error: false,
                materials_array: data
            }

            return result;
            
        } catch (error) {
            if (error instanceof Error){
                if (error instanceof Error){
                    const err = composeError(error)
                    if (err instanceof Error){
                        return(
                            {
                                error: true,
                                error_message: err.message
                            }
                        )
                    }
                }
            }
        }
    }

    useEffect(() => {
        get_materials_to_display(title).then((materials) => {
            setFetchedMaterials(materials);
        });
    }, [title]);

    return(
        <div className='p-8 w-[70%] my-8 flex flex-col justify-around items-left bg-background-400 card'>
            <h2 className='text-5xl max-sm:text-4xl mb-6 text-color-h1'>{title}</h2>
            <div className='flex flex-wrap gap-4 mb-4 justify-center'>
                {title === null ? (
                    <p>title wasn't given</p>
                ) : (
                    fetched_materials?.error === true ? <p className='error'>{fetched_materials?.error_message}</p> : 
                    fetched_materials?.materials_array?.map((material, index) => (
                        <MaterialPreview key={title + index}
                        title={material?.title}
                        description={material?.description}
                        user_id={material?.user_id}
                        profile_picture={material?.profile_picture}
                        user_score={material?.user_score}
                        material_score={material?.material_score}
                        material_link={material?.material_link}
                        preview_link={material?.preview_link} />
                    ))
                )}
            </div>
            <div className='flex justify-center'>
                <Button text="Načíst více" styles="w-40" on_click={() => get_materials_to_display(title)} />
            </div>
        </div>
    )
}

export default Home;