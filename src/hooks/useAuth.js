import { useState} from "react"

export function useAuth() {
    //Inicia já lendo o usuário salvo no navegador
    // persiste mesmo após F5
    const [user, setUser] = useState(() =>{
        try{
            return JSON.parse(localStorage.getItem("usuario"));
        }catch{
            return null;
        }
    });

    function login(data){
        // Salva o usuário no estado e no localStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        setUser(data.usuario);
    }

    function logout(data){
        // Salva o token e o usuário no estado e no localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setUser(null);
    }
    return { user, login, logout };
}