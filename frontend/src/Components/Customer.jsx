import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export default function Customer() {
  const [allPosts, setAllPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    filterPosts();
  }, [allPosts, selectedCategory, searchTerm]);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_BASE}/customer/getPosts`);
      if (response.ok) {
        const data = await response.json();
        // Filter out expired posts (toDate < today)
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const validPosts = data.filter(post => {
          if (!post.toDate) return true; // Keep posts without toDate
          const toDate = new Date(post.toDate);
          return toDate >= today;
        });
        
        setAllPosts(validPosts);
      } else {
        console.error("Failed to fetch posts");
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterPosts = () => {
    let filtered = [...allPosts];

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filter by search term (store name)
    if (searchTerm.trim()) {
      filtered = filtered.filter(post =>
        post.storeName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPosts(filtered);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  const categories = [
    "FASHION",
    "ELECTRONICS",
    "GROCERY",
    "HOME_APPLIANCES",
    "BOOKS",
    "TOYS",
    "SPORTS",
    "BEAUTY",
    "AUTOMOTIVE",
    "HEALTHCARE"
  ];

  if (loading) {
    return (
      <div className="customer-container">
        <div className="loading">Loading amazing deals...</div>
      </div>
    );
  }

  return (
    <div className="customer-container">
      <header className="customer-header">
        <h1 className="customer-title">🎉 Discover Great Deals</h1>
        <p className="customer-subtitle">Find the best discounts from local stores</p>
      </header>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search by store name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="category-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>

        {(selectedCategory || searchTerm) && (
          <button
            onClick={() => {
              setSelectedCategory("");
              setSearchTerm("");
            }}
            className="clear-filters-btn"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="results-info">
        <p className="results-count">Showing {filteredPosts.length} {filteredPosts.length === 1 ? 'deal' : 'deals'}</p>
      </div>

      <div className="posts-grid">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div key={post.postId} className="post-card">
              <div className="discount-badge">
                {post.discount > 0 ? `${post.discount}% OFF` : "Special Offer"}
              </div>
              
              <div className="post-content">
                <h3 className="store-name">{post.storeName}</h3>
                
                <div className="category-tag">
                  {post.category?.replace(/_/g, " ")}
                </div>

                <p className="description">{post.description}</p>

                {(post.fromDate || post.toDate) && (
                  <div className="validity-info">
                    <div className="date-range">
                      {post.fromDate && (
                        <span className="valid-from">📅 Valid from: {formatDate(post.fromDate)}</span>
                      )}
                      {post.toDate && (
                        <span className="valid-until">⏰ Until: {formatDate(post.toDate)}</span>
                      )}
                    </div>
                  </div>
                )}

                {post.phonenumber && (
                  <div className="contact-info">
                    <span className="phone-number">📞 {post.phonenumber}</span>
                  </div>
                )}

                {post.socialMediaUrl && (
                  <a
                    href={post.socialMediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    🔗 Visit Store
                  </a>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p className="no-results-text">😔 No deals found matching your criteria</p>
            <button
              onClick={() => {
                setSelectedCategory("");
                setSearchTerm("");
              }}
              className="reset-btn"
            >
              View All Deals
            </button>
          </div>
        )}
      </div>
    </div>
  );
}