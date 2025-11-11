package Advertiser.Advertiser.Controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import Advertiser.Advertiser.Database.Post;
import Advertiser.Advertiser.Database.StoreProfile;
import Advertiser.Advertiser.Services.StoreServcie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@RequestMapping("/store")
@CrossOrigin(origins = "http://localhost:5173")
public class StoreController {
    @Autowired
    private StoreServcie storeServcie;

    

    @GetMapping("/getProfile")
    public ResponseEntity<?> getProfile(HttpServletRequest request) {
        String email = (String) request.getAttribute("email");
        if (email == null) {
            return ResponseEntity.status(401).body("Unauthorized: No email found");
        }
        StoreProfile profile= storeServcie.getStoreProfile(email);
        if(profile==null){
            return ResponseEntity.status(404).body("Profile not found");
        }
        return ResponseEntity.ok(profile);
    }

    @PostMapping("/addProfile")
    public ResponseEntity<?> addProfile(@RequestBody StoreProfile body, HttpServletRequest request) {
        String email = (String) request.getAttribute("email");
        if (email == null) {
            return ResponseEntity.status(401).body("Unauthorized: No email found");
        }   
        StoreProfile entity = new StoreProfile();
        entity.setEmail(email);
        entity.setStoreName(body.getStoreName());
        entity.setAddress(body.getAddress());
        entity.setPhoneNumber(body.getPhoneNumber());
        entity.setSocialMediaUrl(body.getSocialMediaUrl());
        entity.setCategory(body.getCategory()); 

        storeServcie.addProfile(entity);
        return ResponseEntity.ok("Profile added successfully");
    }
    
    @PostMapping("/newPost")
    public ResponseEntity<?> newPost(@RequestBody Post body, HttpServletRequest request){
        String email=(String)request.getAttribute("email");
        if(email==null){
            return ResponseEntity.status(401).body("Unauthorized: No email found");
        }
        StoreProfile profile=storeServcie.newPost(email, body);
        if(profile==null){
            return ResponseEntity.status(404).body("Profile Not found");
        }
        return ResponseEntity.ok().body(profile);
    }

    @PostMapping("/editPost")
    public ResponseEntity<?> editPost(@RequestBody Post body, HttpServletRequest request, @RequestParam int PostId){
        String email=(String)request.getAttribute("email");
        if(email==null){
            return ResponseEntity.status(401).body("Unauthorized: No email found");
        }
        StoreProfile profile=storeServcie.editPost(PostId, email, body);
        if(profile==null){
            return ResponseEntity.status(404).body("Profile Not found");
        }
        return ResponseEntity.ok().body(profile);
    }

    @PostMapping("/deletePost")
    public ResponseEntity<?> deletePost(HttpServletRequest request, @RequestParam int PostId) {
        String email=(String)request.getAttribute("email");
        if(email==null){
            return ResponseEntity.status(401).body("Unauthorized: No email found");
        }
        StoreProfile profile=storeServcie.deletePost(PostId, email);
        if(profile==null){
            return ResponseEntity.status(404).body("Profile Not found");
        }   
        
        return ResponseEntity.ok().body(profile);
    }
    
    
}