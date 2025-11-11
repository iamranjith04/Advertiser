import { useState } from "react";
import { auth, googleProvider } from "../Firebase/firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    
    const handleEmailEnter = async (e) => {
        e.preventDefault();
        const result = await signInWithEmailAndPassword(auth, email, password)
        const token = await result.user.getIdToken();
        console.log("User token: ", token);
        localStorage.setItem("AdvertiserLoginToken", token);
        navigate("/")
    }

    const handleGoogleLogin = async () => {
        const result = await signInWithPopup(auth, googleProvider);
        const token = await result.user.getIdToken();
        console.log("User token: ", token);
        localStorage.setItem("AdvertiserLoginToken", token);
        navigate("/")
    }
    
    return (
        <div className="login-container">
            <h1 className="login-title">Login/SignIn</h1>
            
            <form className="login-form" onSubmit={handleEmailEnter}>
                <input 
                    className="login-input email-input"
                    type="email" 
                    placeholder="example@gmail.com" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                
                <input
                    className="login-input password-input"
                    value={password}
                    type="password"
                    placeholder="password must at least 7 characters"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                
                <input 
                    className="login-submit-btn" 
                    type="submit" 
                    value="Enter" 
                />
            </form>
            
            <h4 className="login-methods-title">Other Login/signIn methods:</h4>
            
            <button 
                className="google-login-btn"
                onClick={handleGoogleLogin}
            >
                Google Login/Signin
            </button>
        </div>
    );
}