import { useNavigate } from "react-router-dom";
export default function Home() {
    const navigate=useNavigate();
    const redirectToCustomer=()=>{
        navigate("/Customer")
    }
    const redirectToStore=()=>{
        const token=localStorage.getItem("AdvertiserLoginToken");
        if(token===null){
            navigate("/login");
        }
        navigate("/store")
    }
    return (
        <>
          <button onClick={redirectToCustomer}>The Deal Finders<p> explore the discount posting of various store.</p></button>
          <button onClick={redirectToStore}>Campaign Control Center<p> Register your store online and start you campaign</p></button>
        </>
    );
}