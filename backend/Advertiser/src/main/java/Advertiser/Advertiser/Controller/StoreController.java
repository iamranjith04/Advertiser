package Advertiser.Advertiser.Controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping("/store")
public class StoreController {
    
    @GetMapping("/hello")
    public String greeting(HttpServletRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        System.out.println("=== DEBUG INFO ===");
        System.out.println("Authentication object: " + auth);
        System.out.println("Is authenticated: " + (auth != null && auth.isAuthenticated()));
        System.out.println("Principal: " + (auth != null ? auth.getPrincipal() : "null"));
        System.out.println("Authorities: " + (auth != null ? auth.getAuthorities() : "null"));
        
        String uid = (String) request.getAttribute("firebaseUid");
        System.out.println("Firebase UID from request: " + uid);
        System.out.println("==================");

        if (uid == null) {
            return "Unauthorized - UID is null";
        }

        return "User UID: " + uid;
    }
    
}