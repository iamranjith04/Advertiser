import { useNavigate } from "react-router-dom";
export default function Home() {
    const navigate = useNavigate();
    
    const redirectToCustomer = () => {
        navigate("/customer")
    }
    
    const redirectToStore = () => {
        const token = localStorage.getItem("AdvertiserLoginToken");
        if (token === null) {
            navigate("/login");
        }
        navigate("/store")
    }
    
    return (
        <div className="home-container">
            <button className="home-btn customer-btn" onClick={redirectToCustomer}>
                <span className="btn-title">The Deal Finders</span>
                <p className="btn-description">Explore the discount posting of various stores.</p>
            </button>
            
            <button className="home-btn store-btn" onClick={redirectToStore}>
                <span className="btn-title">Campaign Control Center</span>
                <p className="btn-description">Register your store online and start your campaign</p>
            </button>
        </div>
    );
}