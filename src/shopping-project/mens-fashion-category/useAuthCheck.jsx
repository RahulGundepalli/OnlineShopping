// hooks/useAuthCheck.js
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export function useAuthCheck() {
    const [cookies] = useCookies(['userName']);
    const navigate = useNavigate();

    const checkAuthAndProceed = (callback) => {
        if (!cookies['userName']) {
            alert("Please login first to add items to cart");
            navigate('/login-page');
            return false; // Stop execution
        }
        return true; // Continue execution
    };

    return { checkAuthAndProceed, isLoggedIn: !!cookies['userName'] };
}