package Advertiser.Advertiser.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import Advertiser.Advertiser.Database.Post;
import Advertiser.Advertiser.Database.StoreProfile;
import Advertiser.Advertiser.Repository.StoreProfileRepo;

@Service
public class StoreServcie {
    @Autowired
    private StoreProfileRepo storeProfileRepo;

    public StoreProfile getStoreProfile(String email) {
        System.out.println("Fetching profile for email: " + email);
        return storeProfileRepo.findByEmail(email);
    }

    public void addProfile(StoreProfile profile) {
        storeProfileRepo.save(profile);
    }

    public StoreProfile newPost(String email, Post post){
        StoreProfile profile=storeProfileRepo.findByEmail(email);
        if(profile==null){
            return null;
        }
        Post newPost=new Post();
        newPost.setDiscount(post.getDiscount());
        newPost.setStoreName(post.getStoreName());
        newPost.setDescription(post.getDescription());
        newPost.setAddress(post.getAddress());
        newPost.setFromDate(post.getFromDate());
        newPost.setToDate(post.getToDate());
        newPost.setSocialMediaUrl(post.getSocialMediaUrl());
        newPost.setStoreName(post.getStoreName());
        newPost.setWebUrl(post.getWebUrl());
        newPost.setCategory(post.getCategory());
        newPost.setPhonenumber(post.getPhonenumber());
        profile.addPost(newPost);
        return profile;
    }

    public StoreProfile editPost(int Pid, String email, Post newDetail){
        StoreProfile profile=storeProfileRepo.findByEmail(email);
        if(profile==null){
            return null;
        }
        for(Post editPost:profile.getPosts()){
            if(editPost.getPostId()==Pid){
                editPost.setDiscount(newDetail.getDiscount());
                editPost.setStoreName(newDetail.getStoreName());
                editPost.setDescription(newDetail.getDescription());
                editPost.setAddress(newDetail.getAddress());
                editPost.setFromDate(newDetail.getFromDate());
                editPost.setToDate(newDetail.getToDate());
                editPost.setSocialMediaUrl(newDetail.getSocialMediaUrl());
                editPost.setStoreName(newDetail.getStoreName());
                editPost.setWebUrl(newDetail.getWebUrl());
                editPost.setCategory(newDetail.getCategory());
                editPost.setPhonenumber(newDetail.getPhonenumber());
                return profile;
            }
        }
        return null;
    }
    
}
