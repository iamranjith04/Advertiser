package Advertiser.Advertiser.Controller;

// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping("/store")
public class StoreController {
    
    @GetMapping("/hello")
    public String greeting(HttpServletRequest request) {
        //Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String uid = (String) request.getAttribute("firebaseUid");
        if (uid == null) {
            return "Unauthorized - UID is null";
        }

        return "User UID: " + uid;
    }
    
}