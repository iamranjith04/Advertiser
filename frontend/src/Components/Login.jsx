import { useState } from "react";
import { auth, googleProvider } from "../Firebase/firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate= useNavigate();
    const handleEmailEnter = async() =>{
        e.preventDefault();
        const result= await signInWithEmailAndPassword(auth, email, password)
        const token= await result.user.getIdToken();
        console.log("User token: ", token);
        localStorage.setItem("AdvertiserLoginToken", token);
        navigate("/")
    }

    const handleGoogleLogin = async() =>{
        const result= await signInWithPopup(auth, googleProvider);
        const token= await result.user.getIdToken();
        console.log("User token: ", token);
        localStorage.setItem("AdvertiserLoginToken", token);
        navigate("/")
    }
    return(
        <>
            <h1>Login/SignIn</h1>
            <form onSubmit={handleEmailEnter}>
                <input 
                    type="email" 
                    placeholder="example@gmail.com" 
                    value={email} 
                    onChange={(e)=>setEmail(e.target.value)}
                />
                <input
                    value={password}
                    type="password"
                    placeholder="password must atleast 7 characters"
                    onChange={(e)=>setPassword(e.target.value)}
                />
                <input type="submit" value="Enter" />
            </form>
            <h4>Other Login/signIn methods:</h4>
            <button onClick={handleGoogleLogin}>Google Login/Signin</button>
        </>
    );
}