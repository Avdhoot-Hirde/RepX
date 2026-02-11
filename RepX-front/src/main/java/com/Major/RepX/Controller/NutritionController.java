package com.Major.RepX.Controller;

import com.Major.RepX.Entity.Nutrition;
import com.Major.RepX.Entity.User;
import com.Major.RepX.Service.NutritionService;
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
@RequestMapping("/nutrition")
public class NutritionController {

    @Autowired
    private NutritionService nutritionService;

    @Autowired
    private UserService userService;

    // 🔹 Fetch all saved nutrition items for the logged-in user
    @GetMapping
    public ResponseEntity<?> showNutritionContent() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User byEmail = userService.findByEmail(email);

        if (byEmail == null || byEmail.getNutritionList() == null || byEmail.getNutritionList().isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

        return new ResponseEntity<>(byEmail.getNutritionList(), HttpStatus.OK);
    }

    // 🔹 Get personalized guidance for a specific food item
    @GetMapping("/guidance/{meal}")
    public ResponseEntity<?> getNutritionGuidance(@PathVariable String meal) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        String guidance = nutritionService.guidance(meal, email);
        return new ResponseEntity<>(guidance, HttpStatus.OK);
    }

    // 🔹 Fetch AI nutrition info and save it for the user
    @PostMapping
    public ResponseEntity<?> fetchNutritionInfo(@RequestBody Map<String, String> payload) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();

        String food = payload.get("FoodItem");
        String meal = payload.get("Meal");

        Nutrition nutritionInfo = nutritionService.getNutritionInfo(food, meal);
        nutritionService.saveNewNutrition(nutritionInfo, email);

        return new ResponseEntity<>(nutritionInfo, HttpStatus.OK);
    }

    // 🔹 Delete a saved nutrition item
    @DeleteMapping("/{foodName}")
    public ResponseEntity<?> deleteNutrition(@PathVariable String foodName) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();

        boolean deleted = nutritionService.deleteNutritionEntry(foodName, email);
        if (deleted) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>("Nutrition item not found", HttpStatus.NOT_FOUND);
    }
}
