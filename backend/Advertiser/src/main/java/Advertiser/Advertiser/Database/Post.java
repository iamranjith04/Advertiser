package Advertiser.Advertiser.Database;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Post {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int postId;

    private float discount;
    private String storeName;
    private String description;
    private String address;
    private LocalDate fromDate;
    private LocalDate toDate;
    private CategoryList category;
    private String socialMediaUrl;
    private int whistlistCount;
    private String webUrl;
    private String phonenumber;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "store_profile_id")
    @JsonIgnore
    private StoreProfile storeProfile;
    
    public Post() {
    }
    
    public String getWebUrl() {
        return webUrl;
    }

    public void setWebUrl(String webUrl) {
        this.webUrl = webUrl;
    }

    public String getPhonenumber() {
        return phonenumber;
    }

    public void setPhonenumber(String phonenumber) {
        this.phonenumber = phonenumber;
    }

    public Post(int postId, float discount, String storeName, String description, String address, LocalDate fromDate,
            LocalDate toDate, CategoryList category, String socialMediaUrl, int whistlistCount, String webUrl,
            String phonenumber) {
        this.postId = postId;
        this.discount = discount;
        this.storeName = storeName;
        this.description = description;
        this.address = address;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.category = category;
        this.socialMediaUrl = socialMediaUrl;
        this.whistlistCount = whistlistCount;
        this.webUrl = webUrl;
        this.phonenumber = phonenumber;
    }

    public int getPostId() {
        return postId;
    }
    public void setPostId(int postId) {
        this.postId = postId;
    }
    public float getDiscount() {
        return discount;
    }
    public void setDiscount(float discount) {
        this.discount = discount;
    }
    public String getStoreName() {
        return storeName;
    }
    public void setStoreName(String storeName) {
        this.storeName = storeName;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public String getAddress() {
        return address;
    }
    public void setAddress(String address) {
        this.address = address;
    }
    public LocalDate getFromDate() {
        return fromDate;
    }
    public void setFromDate(LocalDate fromDate) {
        this.fromDate = fromDate;
    }
    public LocalDate getToDate() {
        return toDate;
    }
    public void setToDate(LocalDate toDate) {
        this.toDate = toDate;
    }
    public CategoryList getCategory() {
        return category;
    }
    public void setCategory(CategoryList category) {
        this.category = category;
    }
    public String getSocialMediaUrl() {
        return socialMediaUrl;
    }
    public void setSocialMediaUrl(String socialMediaUrl) {
        this.socialMediaUrl = socialMediaUrl;
    }
    public int getWhistlistCount() {
        return whistlistCount;
    }
    public void setWhistlistCount(int whistlistCount) {
        this.whistlistCount = whistlistCount;
    }
    public StoreProfile getStoreProfile() {
        return storeProfile;
    }

    public void setStoreProfile(StoreProfile storeProfile) {
        this.storeProfile = storeProfile;
    }
}
