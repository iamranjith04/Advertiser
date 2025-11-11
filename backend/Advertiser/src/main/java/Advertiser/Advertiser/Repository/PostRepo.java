package Advertiser.Advertiser.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import Advertiser.Advertiser.Database.Post;


public interface PostRepo extends JpaRepository<Post, Integer> {
	
}
