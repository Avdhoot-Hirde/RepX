package com.Major.RepX.Controller;

import com.Major.RepX.Entity.User;
import com.Major.RepX.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserService userService;

    @PutMapping("/update")
    public ResponseEntity<?> updateUserDetails(@RequestBody User userData){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email= authentication.getName();
        User user=userService.findByEmail(email);
        userService.updateUserDetails(user,userData);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping
    public ResponseEntity<?> getUserDetails() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User user = userService.findByEmail(email);
        Map<String, Object> userDetails = Map.of(
            "userName", user.getUserName(),
            "email", user.getEmail(),
            "age", user.getAge(),
            "weight", user.getWeight(),
            "height", user.getHeight()
        );
        return new ResponseEntity<>(userDetails, HttpStatus.OK);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User user = userService.findByEmail(email);
        userService.deleteByEmail(user);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
