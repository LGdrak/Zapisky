import { type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { reroute } from "../Utils/reroute";

const MaterialPreview = ({ title, description, user_id, profile_picture, user_score, material_score, material_link, preview_link}: 
    { title: string; description: string; user_id: string; profile_picture: string; user_score: string; material_score: string; material_link: string; preview_link: string }) => {
    
    const navigate = useNavigate();
    
    return(
        <div className="border w-60 min-w-60 p-4 rounded-xl relative z-10 transition-all transition-discrete hover:scale-105" onClick={() => {reroute("/search:" + material_link, navigate)}}>
            <h1 className="text-base-h text-2xl">{title || "Zápisek"}</h1>
            <UserAvatar user_id={user_id} profile_picture={profile_picture} user_score={user_score} />
            <p className="w-40 ml-2">{description || "Dokonale poeticky zpracovaný zápisek básně Balada o prdu."}</p>
            <img className="rounded w-30 h-30 m-1 ring-2 mx-auto" onClick={() => {reroute("/search:" + material_link, navigate)}} src={preview_link || "https://imgs.search.brave.com/wZT_YREyZAn5aBunhCzcEvOa64N74R1KcR153fEA4W4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA5LzEwLzgyLzI3/LzM2MF9GXzkxMDgy/MjcyOV8ybnM0c1hx/eksyQW5QRFdra0lM/WWFtZDNBN2FpT3BV/TS5qcGc"}></img>
            {/* the material score, maybe in stars ??? */}
            <p className="text-sm mt-2 text-center">{material_score || "rating: 10/10"}</p>
        </div>
    )
}

export const UserAvatar = ({ user_id, profile_picture, user_score}: { user_id: string; profile_picture: string; user_score: string }) => {
    const navigate = useNavigate();

    const reroute_to_user_account = (e: React.MouseEvent, user_id: string) => {
        e.stopPropagation();
        reroute("/search:" + user_id, navigate);
    }

    return(
        <div className="absolute top-2 right-2 text-center transition-all transition-discrete hover:-translate-y-2">
            <img className="rounded w-12 h-12 m-1 ring-2 " onClick={(e) => {reroute_to_user_account(e, user_id)}} src={profile_picture || "https://lh3.googleusercontent.com/a/ACg8ocL7244AEbMwcUOYoUzGSOeU-hfoiWf7hqKWNaNAEyUTWP0ap3w=s288-c-no"}></img>
            {/* this number will represent a score the person has as reliabilty. There will alse be added a score for the material itself in the future (that means when the actual backend will work and i can implement it) */}
            <p>{user_score || "10/10"}</p>
        </div>
    )
}

export default MaterialPreview