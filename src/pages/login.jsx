import { useEffect } from "react";
import { loadUsers } from "../data/users";
import { toast } from "sonner";
import { useNavigate } from "react-router";

function LoginPage() {
    const navigate = useNavigate();
    function handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        const dataFromLS = JSON.parse(localStorage.getItem('users'));
        const userFound = dataFromLS.find(user => user.email === data.email);
        if (!userFound) {
            toast.error('Usuario no encontrado');
            localStorage.setItem('auth', JSON.stringify({
                auth: false
            }));
            return;   
        }
        
        const passwordMatch = data.password === userFound.password;
        if (!passwordMatch) {
            toast.error('Password incorrecto');
            localStorage.setItem('auth', JSON.stringify({
                auth: false
            }));
            return
        };
        delete userFound.password;
        localStorage.setItem('auth', JSON.stringify({
            auth: true,
            ...userFound,
            date: new Date()
        }));
        navigate('/admin');
    }

    useEffect(() => {
        function checkAuth() {
            const userAuth = JSON.parse(localStorage.getItem('auth'));
            if (userAuth && userAuth.auth) {
                navigate('/admin');
                return;
            }
        }
        checkAuth();
        loadUsers();
    }, [])

    return(
        <>
            <form onSubmit={(e) => {handleLogin(e)}}>
                <input
                    type="email"
                    name="email"
                    minLength={4}
                    maxLength={250}
                    placeholder="Email"
                />
                <input
                    type="password"
                    name="password"
                    minLength={8}
                    maxLength={250}
                    placeholder="Contraseña"
                />
                <button>Iniciar Sesion</button>
            </form>
        </>
    )
};

export default LoginPage;