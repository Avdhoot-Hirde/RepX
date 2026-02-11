package com.Major.RepX.Service;
import java.util.*;

import com.Major.RepX.Entity.Nutrition;
import com.Major.RepX.Entity.User;
import com.Major.RepX.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {
    @Autowired
    private UserRepo repo;


    private static final PasswordEncoder passwordEncoder=new BCryptPasswordEncoder();
    public void saveNewUser(User user){
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        repo.save(user);
    }

    @Transactional
    public void updateUserDetails(User exists,User userData) {
        if (exists == null) {
            throw new RuntimeException("User not found");
        }

        // Update only provided fields
        if (userData.getUserName() != null && !userData.getUserName().isEmpty()) {
            exists.setUserName(userData.getUserName());
        }
        if (userData.getWeight() > 0) {
            exists.setWeight(userData.getWeight());
        }
        if (userData.getHeight() > 0) {
            exists.setHeight(userData.getHeight());
        }
        if (userData.getAge() > 0) {
            exists.setAge(userData.getAge());
        }
        if (userData.getGender() != null && !userData.getGender().isEmpty()) {
            exists.setGender(userData.getGender());
        }


        exists.setBmi(calculateBmi(exists.getWeight(), exists.getHeight()));

        // Handle password
        if (userData.getPassword() != null && !userData.getPassword().isEmpty() &&
                !passwordEncoder.matches(userData.getPassword(), exists.getPassword())) {
            exists.setPassword(passwordEncoder.encode(userData.getPassword()));
        }

        repo.save(exists);
    }


    private double calculateBmi(int weight, int height) {
        return weight/Math.pow((height/100.0),2);
    }


    public User findByEmail(String email) {
        return repo.findByEmail(email);
    }

    public void deleteByEmail(User user) {
        repo.deleteByEmail(user.getEmail());
    }

    public void saveUser(User user) {
        repo.save(user);
    }
}
