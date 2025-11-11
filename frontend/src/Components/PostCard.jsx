import { useState } from "react";

export default function PostCard({ postData, onEdit, onDelete }) {
  const safeDate = (v) => (typeof v === "string" ? v.slice(0, 10) : "");

  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState({
    discount: postData.discount ?? "",
    description: postData.description ?? "",
    fromDate: safeDate(postData.fromDate),
    toDate: safeDate(postData.toDate)
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onEdit(postData.postId, editValues);
    setIsEditing(false);
  };

  return (
    <div className="post-card">
      {!isEditing ? (
        <>
          <h3 className="post-discount">Discount: {postData.discount}%</h3>
          <h5 className="post-store-name">{postData.storeName}</h5>
          <p className="post-description">{postData.description}</p>
          <p className="post-valid-from">Valid From: {safeDate(postData.fromDate)}</p>
          <p className="post-valid-to">Valid To: {safeDate(postData.toDate)}</p>
          <p className="post-contact">Contact: {postData.phoneNumber}</p>
          
          <a 
            className="post-social-link"
            href={postData.socialMediaUrl} 
            target="_blank" 
            rel="noreferrer"
          >
            Social Media
          </a>

          <br />

          <button 
            className="post-edit-btn"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
          
          <button 
            className="post-delete-btn"
            onClick={() => onDelete(postData.postId)}
          >
            Delete
          </button>
        </>
      ) : (
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            className="edit-discount-input"
            name="discount"
            type="number"
            value={editValues.discount}
            onChange={handleChange}
            required
          />
          
          <input
            className="edit-description-input"
            name="description"
            type="text"
            value={editValues.description}
            onChange={handleChange}
            required
          />

          <label className="edit-date-label">
            From:
            <input
              className="edit-from-date"
              name="fromDate"
              type="date"
              value={editValues.fromDate}
              onChange={handleChange}
              required
            />
          </label>

          <label className="edit-date-label">
            To:
            <input
              className="edit-to-date"
              name="toDate"
              type="date"
              value={editValues.toDate}
              onChange={handleChange}
              required
            />
          </label>

          <button 
            className="edit-save-btn"
            type="submit"
          >
            Save
          </button>
          
          <button 
            className="edit-cancel-btn"
            type="button" 
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}