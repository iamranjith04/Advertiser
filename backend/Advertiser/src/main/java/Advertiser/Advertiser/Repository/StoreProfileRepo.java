package Advertiser.Advertiser.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import Advertiser.Advertiser.Database.StoreProfile;

public interface StoreProfileRepo extends JpaRepository<StoreProfile, String> {
    StoreProfile findByEmail(String email);
    
}
