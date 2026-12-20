import { useNavigate } from 'react-router-dom';

export const reroute = (path: string, navigate: ReturnType<typeof useNavigate>) => {
    try {
        navigate(path);
    } catch (error) {
        // Optionally handle navigation errors here, e.g., log or set an error state
        console.error("Navigation error:", error);
    }
}