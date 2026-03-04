import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import { toast } from "sonner";

function ProtectedRoutes() {
    const navigate = useNavigate();
    useEffect(() => {
        function checkAuth() {
            const userAuth = JSON.parse(localStorage.getItem('auth'));
            if (!userAuth || !userAuth.auth) {
                navigate('/login');
                toast.error('Debes iniciar sesion');
                return;
            }
        }
        checkAuth();
    }, []);
    return <Outlet/>
}

export default ProtectedRoutes;
