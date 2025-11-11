export default function PostCard({ postData }) { 
    return(
        <div className="post-card">
            <h3>Discount: {postData.discountPercentage}%</h3>
            <h5>{postData.storeName}</h5>
            <p>{postData.description}</p>
            <p>Valid From: {postData.validFrom}</p>
            <p>Valid To: {postData.validTo}</p>
            <p>Contact: {postData.phoneNumber}</p>
            <a href={postData.SocialMediaUrl}>Social Media</a>
        </div>
    )
}