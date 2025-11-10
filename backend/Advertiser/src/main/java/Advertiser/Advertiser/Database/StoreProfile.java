package Advertiser.Advertiser.Database;

import java.util.List;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class StoreProfile {
    
    @Id
    private String email;
    private String storeName;
    private String address;
    private String phoneNumber;
    private String SocialMediaUrl;
    private CategoryList category;

    @OneToMany(mappedBy = "storeProfile")
    List<Post> posts;
    public StoreProfile() {
    }
    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public String getStoreName() {
        return storeName;
    }
    public void setStoreName(String storeName) {
        this.storeName = storeName;
    }
    public String getAddress() {
        return address;
    }
    public void setAddress(String address) {
        this.address = address;
    }
    public String getPhoneNumber() {
        return phoneNumber;
    }
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    public String getSocialMediaUrl() {
        return SocialMediaUrl;
    }
    public void setSocialMediaUrl(String socialMediaUrl) {
        SocialMediaUrl = socialMediaUrl;
    }
    public CategoryList getCategory() {
        return category;
    }
    public void setCategory(CategoryList category) {
        this.category = category;
    }
    public List<Post> getPosts() {
        return posts;
    }
    public void setPosts(List<Post> posts) {
        this.posts = posts;
    }
    
    public void addPost(Post post){
        posts.add(post);
    }
}
