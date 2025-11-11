import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PostCard from "./PostCard";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Store() {
  const [profile, setProfile] = useState({ posts: [] });
  const [loading, setLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);
  const [isAddProfile, setIsAddProfile] = useState(false);
  const navigate = useNavigate();

  const getToken = () => localStorage.getItem("AdvertiserLoginToken");

  const safeFetch = async (url, options = {}) => {
    const token = getToken();
    if (!token) {
      navigate("/login");
      return null;
    }

    const res = await fetch(url, {
      ...options,
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });

    if (res.status === 401) {
      alert("Unauthorized. Login again.");
      localStorage.removeItem("AdvertiserLoginToken");
      navigate("/login");
      return null;
    }

    if (res.status === 404) return "NOT_FOUND";

    try {
      return await res.json();
    } catch {
      return null;
    }
  };

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    const result = await safeFetch(`${API_BASE}/store/getProfile`, {
      method: "GET"
    });

    if (result === "NOT_FOUND") {
      setIsAddProfile(true);
      setLoading(false);
      return;
    }

    setProfile(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleAddProfile = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const body = {
      storeName: form.get("storeName"),
      address: form.get("address"),
      phoneNumber: form.get("phoneNumber"),
      socialMediaUrl: form.get("socialMediaUrl"),
      category: form.get("category")
    };

    const result = await safeFetch(`${API_BASE}/store/addProfile`, {
      method: "POST",
      body: JSON.stringify(body)
    });

    if (result) {
      alert("Profile created successfully");
      setIsAddProfile(false);
      fetchProfile();
    }
  };

  const handleNewPost = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const body = {
      discount: form.get("discount"),
      description: form.get("description"),
      fromDate: form.get("validFrom"),
      toDate: form.get("validTo"),
      storeName: profile.storeName,
      address: profile.address,
      phoneNumber: profile.phoneNumber,
      socialMediaUrl: profile.socialMediaUrl,
      category: profile.category
    };

    const result = await safeFetch(`${API_BASE}/store/newPost`, {
      method: "POST",
      body: JSON.stringify(body)
    });

    if (result) {
      alert("Post added successfully");
      setIsPosting(false);
      fetchProfile();
    }
  };

  const handleEditPost = async (postId, updatedData) => {
    const payload = {
      ...updatedData,
      storeName: profile.storeName,
      address: profile.address,
      phoneNumber: profile.phoneNumber,
      socialMediaUrl: profile.socialMediaUrl,
      category: profile.category
    };

    const url = `${API_BASE}/store/editPost?PostId=${postId}`;

    const result = await safeFetch(url, {
      method: "POST",
      body: JSON.stringify(payload)
    });

    if (result !== null) {
      alert("Post updated successfully");
      fetchProfile();
    }
  };

  const handleDeletePost = async (postId) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    const url = `${API_BASE}/store/deletePost?PostId=${postId}`;

    const result = await safeFetch(url, {
      method: "POST"
    });

    if (result !== null) {
      alert("Post deleted");
      fetchProfile();
    }
  };

  if (loading) return <div className="store-loading">Loading...</div>;

  return (
    <div className="store-container">
      {isAddProfile && (
        <form className="profile-form" onSubmit={handleAddProfile}>
          <input 
            className="profile-input store-name-input"
            name="storeName" 
            type="text" 
            placeholder="Store Name" 
            required 
          />
          
          <input 
            className="profile-input store-address-input"
            name="address" 
            type="text" 
            placeholder="Store Address" 
            required 
          />
          
          <input 
            className="profile-input phone-number-input"
            name="phoneNumber" 
            type="text" 
            placeholder="Phone Number" 
            required 
          />
          
          <input 
            className="profile-input social-media-input"
            name="socialMediaUrl" 
            type="text" 
            placeholder="Social Media URL" 
            required 
          />

          <select 
            className="category-select"
            name="category" 
            defaultValue="" 
            required
          >
            <option value="" disabled>Select Category</option>
            <option value="FASHION">Fashion</option>
            <option value="ELECTRONICS">Electronics</option>
            <option value="GROCERY">Grocery</option>
            <option value="HOME_APPLIANCES">Home Appliances</option>
            <option value="BOOKS">Books</option>
            <option value="TOYS">Toys</option>
            <option value="SPORTS">Sports</option>
            <option value="BEAUTY">Beauty</option>
            <option value="AUTOMOTIVE">Automotive</option>
            <option value="HEALTHCARE">Healthcare</option>
          </select>

          <input 
            className="profile-submit-btn"
            type="submit" 
            value="Create Profile" 
          />
        </form>
      )}

      <ul className="posts-list">
        {profile.posts?.length > 0 ? (
          profile.posts.map((post) => (
            <li key={post.postId} className="post-list-item">
              <PostCard
                postData={post}
                onEdit={handleEditPost}
                onDelete={handleDeletePost}
              />
            </li>
          ))
        ) : (
          <p className="no-posts-message">No posts yet</p>
        )}
      </ul>

      <button 
        className="new-post-btn"
        onClick={() => setIsPosting(true)}
      >
        + Post
      </button>

      {isPosting && (
        <form className="posting-form" onSubmit={handleNewPost}>
          <input 
            className="post-input discount-input"
            name="discount" 
            type="number" 
            placeholder="Discount %" 
            required 
          />
          
          <input 
            className="post-input description-input"
            name="description" 
            type="text" 
            placeholder="Description" 
            required 
          />

          <label className="date-label">
            Valid From:
            <input 
              className="date-input valid-from-input"
              name="validFrom" 
              type="date" 
              required 
            />
          </label>
          
          <label className="date-label">
            Valid To:
            <input 
              className="date-input valid-to-input"
              name="validTo" 
              type="date" 
              required 
            />
          </label>

          <div className="store-info-display">
            <div className="store-info-item">Store: {profile.storeName}</div>
            <div className="store-info-item">Address: {profile.address}</div>
            <div className="store-info-item">Contact: {profile.phoneNumber}</div>
            <div className="store-info-item">Website: {profile.socialMediaUrl}</div>
            <div className="store-info-item">Category: {profile.category}</div>
          </div>

          <input 
            className="post-submit-btn"
            type="submit" 
            value="Post" 
          />
        </form>
      )}
    </div>
  );
}