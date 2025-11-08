package Advertiser.Advertiser.Security.Configuration;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;

import java.io.FileInputStream;

@Configuration
@Order(Ordered.HIGHEST_PRECEDENCE)
public class FirebaseConfig {

    @Bean
    public FirebaseApp initializeFirebase() {
        try {
            if (FirebaseApp.getApps().isEmpty()) {
                FileInputStream serviceAccount = new FileInputStream(
                    "backend/Advertiser/src/main/java/Advertiser/Advertiser/Security/advertiser-7e30f-firebase-adminsdk-fbsvc-91bcbcf8b7.json"
                );

                FirebaseOptions options = FirebaseOptions.builder()
                        .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                        .build();

                FirebaseApp app = FirebaseApp.initializeApp(options);
                System.out.println("Firebase initialized successfully.");
                return app;
            } else {
                System.out.println("Firebase already initialized.");
                return FirebaseApp.getInstance();
            }

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Firebase initialization failed.", e);
        }
    }
}
