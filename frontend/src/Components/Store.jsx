import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";


const API_BASE = import.meta.env.VITE_API_BASE;

export default function Store(){
    const [isPosting,setIsPosting]= useState(false);
    const [profile,setProfile]= useState({ post: [] }); 
    const [isAddProfile,setIsAddProfile]= useState(false);
    const navigate= useNavigate();
    const fetchPosts=async()=>{
        const token=localStorage.getItem("AdvertiserLoginToken");
        if(token===null){
            navigate("/login");
        }
        const response = await fetch(`${API_BASE}/store/getProfile`,{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+token
            }
        })
        if(response.ok){
            const data= await response.json();
            setProfile(data);
        }
        else if(response.status===404){
            setIsAddProfile(true);
        }
        else if(response.status===401){
            alert("Unauthorized Access, Please login again");
            navigate("/login");
        }
        
    }
    useEffect(()=>{fetchPosts();},[]);

    const handleNewPost=async(e)=>{
        e.preventDefault();
        const token=localStorage.getItem("AdvertiserLoginToken");
        if(token===null){
            navigate("/login");
            return;
        }
        console.log(token);
        const response = await fetch(`${API_BASE}/store/addPost`,{
            method:"POST",
            headers:{  
                "Authorization":"Bearer "+token,
                "Content-Type": "application/json"
            },
            body:JSON.stringify({
                discountPercentage:e.target[0].value,
                description:e.target[1].value,  
                storeName:profile.storeName,
                validFrom:e.target[2].value,
                validTo:e.target[3].value,
                storeAddress:profile.storeAddress,
                phoneNumber:profile.phoneNumber,
                SocialMediaUrl:profile.SocialMediaUrl,
                category:profile.category
            })
        })
        if(response.ok){
            alert("Post added successfully");
            setIsPosting(false);
            const data= await response.json();
            setProfile(data);
        }
        else{
            alert("Error adding post, please try again");
        }
    }

    const handleAddProfile=async(e)=>{
        e.preventDefault();
        const token=localStorage.getItem("AdvertiserLoginToken");   
        if(token===null){
            navigate("/login");
            return;
        }
        const response = await fetch(`${API_BASE}/store/addProfile`,{
            method:"POST",
            headers:{   
                "Authorization":"Bearer "+token,
                "Content-Type": "application/json"
            },
            body:JSON.stringify({
                storeName:e.target[0].value,
                storeAddress:e.target[1].value,
                phoneNumber:e.target[2].value,  
                SocialMediaUrl:e.target[3].value,
                category:e.target[4].value
            })
        })
        if(response.ok){
            alert("Profile created successfully");
            setIsAddProfile(false);
            const data= await response.json();
            setProfile(data);
        }
        else{
            alert("Error creating profile, please try again");
        }
    
    }
    return(
        <>
            {isAddProfile && <form className="ProfileForm" onSubmit={(e)=>handleAddProfile(e)}>
                <input type="text" placeholder="Store Name" required/>
                <input type="text" placeholder="Store Address" required/>
                <input type="text" placeholder="Phone Number" required/>
                <input type="text" placeholder="Social Media URL" required/>
                <select required>
                    <option value="" disabled selected>Select Category</option>
                    <option value="FASHION">Clothing</option>  
                    <option value="GROCERY">Electronics</option>
                    <option value="HOME_APPLIANCES">Groceries</option>
                    <option value="BOOKS">Home Decor</option>  
                    <option value="TOYS">Home Decor</option>
                    <option value="SPORTS">Home Decor</option>
                    <option value="BEAUTY">Home Decor</option>
                    <option value="AUTOMOTIVE">Home Decor</option>
                    <option value="HEALTHCARE">Home Decor</option>
                </select>
                <input type="submit" value="Create Profile"/>
                </form>}
            <ul>
               {profile.post && profile.post.map((ele, index) => (
                    <li key={index}>
                        <PostCard postData={ele} /> 
                    </li>
                ))}
            </ul>
            <button onClick={()=>{setIsPosting(true)}}>+Post</button>
            {isPosting && <form className="PostingForm" onSubmit={(e)=>handleNewPost(e)}>
                    <input type="number" placeholder="Discount %" required/><label> % off</label>
                    <label>Store Name:{profile.storeName}</label>
                    <input type="text" placeholder="Description" required/>
                    <label>From:<input type="date" required/></label>
                    <label>To:<input type="date" required/></label>
                    <label>Address:{profile.storeAddress}</label>
                    <label>Contact:{profile.phoneNumber}</label>
                    <label>Website: {profile.SocialMediaUrl}</label>
                    <label>Categories:{profile.category}</label>
                    <input type="submit" value="Post"/>
                </form>}
        </>
    );
    
}