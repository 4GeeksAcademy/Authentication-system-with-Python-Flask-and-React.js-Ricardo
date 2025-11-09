import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState } from "react";

export const LogIn = () => {
    const { store, dispatch } = useGlobalReducer();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const backEndUrl = import.meta.env.VITE_BACKEND_URL;


    const handleClick = () => {
        const options = {
            method: 'POST',
            body: JSON.stringify({
                "email": email,
                "password": password
            })
        }
        fetch(backEndUrl, options)
            .then(resp => {
                if (resp.status == 200) return resp.json();
                else alert("There has been an error")
            })
            .then()
            .catch()
    }

    return (
        <div>
            <h1>Log In</h1>
            <div className="mt-3">
                <label htmlFor="email_input">Enter Email</label><br />
                <input id="email_input" className="input" type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mt-3">
                <label htmlFor="password_input">Enter Password</label><br />
                <input id="password_input" className="input" type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="mt-3">
                <button className="btn btn-success" onClick={handleClick}>Log In</button>
            </div>
        </div>
    );
};
