package Advertiser.Advertiser.Security;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.DependsOn;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import Advertiser.Advertiser.Security.Component.FirebaseFilter;

@Configuration
@DependsOn("initializeFirebase")
public class SecurityConfig {

    @Autowired
    private FirebaseFilter firebaseFilter;
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        System.out.println("configuring security.............");
        http
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        .requestMatchers("/customer/**").permitAll()
                        .requestMatchers("/store/**").authenticated()
                        .anyRequest().authenticated()
                )
                .addFilterBefore(firebaseFilter,UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
