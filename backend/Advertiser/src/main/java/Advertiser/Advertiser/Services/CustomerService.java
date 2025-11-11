package Advertiser.Advertiser.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import Advertiser.Advertiser.Repository.PostRepo;

@Service
public class CustomerService {
    
    @Autowired
    private PostRepo postRepo;

    public Object getAllPosts() {
        return postRepo.findAll();
    }
}
