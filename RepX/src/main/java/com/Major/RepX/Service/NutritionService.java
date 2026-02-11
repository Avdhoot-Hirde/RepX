package com.Major.RepX.Service;

import com.Major.RepX.Entity.Nutrition;
import com.Major.RepX.Entity.User;
import com.Major.RepX.Repository.NutritionRepository;
import com.Major.RepX.Repository.UserRepo;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NutritionService {

    @Autowired
    private NutritionRepository nutritionRepository;

    @Autowired
    private AiService aiService;

    @Autowired
    private UserRepo repo;

    @Autowired
    private UserService userService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    // 🔹 Generate nutrition info using AI (do not save yet)
    public Nutrition getNutritionInfo(String food, String meal) {
        String prompt = """
            You are a nutrition expert.
            I ate %s.
            Return only a JSON object with approximate nutrition values in this exact format:
            {
              "calories": number,
              "protein": number,
              "carbohydrates": number,
              "fat": number
            }
            Do not include any text or explanations outside the JSON.
            """.formatted(food);

        try {
            // 🔸 Get AI JSON
            String response = aiService.call(prompt);
            System.out.println("AI Response:\n" + response);

            // 🔸 Clean text to extract JSON
            response = extractJson(response);

            // 🔸 Convert JSON to Nutrition object
            Nutrition nutrition = objectMapper.readValue(response, Nutrition.class);
            nutrition.setFoodName(food);
            nutrition.setMeal(meal);

            return nutrition; // ✅ Don’t save here
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to parse nutrition info: " + e.getMessage());
        }
    }

    // 🔹 Save nutrition info to both user and global repo
    @Transactional
    public void saveNewNutrition(Nutrition nutritionInfo, String email) {
        try {
            User user = repo.findByEmail(email);
            if (user == null) throw new RuntimeException("User not found");

            Nutrition saved = nutritionRepository.save(nutritionInfo);
            user.getNutritionList().add(saved);
            userService.saveUser(user);

            System.out.println("✅ Saved nutrition: " + saved.getFoodName() + " (" + saved.getMeal() + ")");
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to save nutrition info to user", e);
        }
    }

    // 🔹 Delete nutrition entry by food name
    @Transactional
    public boolean deleteNutritionEntry(String foodName, String email) {
        boolean removed = false;
        try {
            User user = repo.findByEmail(email);
            if (user == null) throw new RuntimeException("User not found");

            removed = user.getNutritionList().removeIf(
                    x -> x.getFoodName().equalsIgnoreCase(foodName)
            );

            if (removed) {
                userService.saveUser(user);
                nutritionRepository.deleteByFoodName(foodName);
                System.out.println("✅ Deleted nutrition entry: " + foodName);
            } else {
                System.out.println("⚠️ No nutrition found for: " + foodName);
            }

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to delete nutrition entry", e);
        }
        return removed;
    }

    // 🔹 Generate personalized guidance from AI
    public String guidance(String meal, String email) {
        User user = repo.findByEmail(email);

        List<Nutrition> matching = user.getNutritionList().stream()
                .filter(x -> x.getMeal().equalsIgnoreCase(meal))
                .collect(Collectors.toList());

        if (matching.isEmpty()) {
            throw new RuntimeException("No nutrition info found for food: " + meal);
        }

        Nutrition first = matching.getFirst();

        String prompt = """
            You are a certified fitness and nutrition expert.
            A user will provide their daily diet and body details:
            Calories (kcal)=%s      
            Fat (g)=%s
            Carbohydrates (g)=%s  
            Protein (g)=%s  
            Height (cm)=%s  
            Weight (kg)=%s  
            Age (years)=%s       
            Gender=%s          
            BMI=%s          
            foodName=%s
            Based on these inputs, give concise, practical, and personalized advice in under 10 bullet points:
            - Workout Guidance (type, duration, intensity)
            - Detailed Diet Advice (what to increase/decrease)
            - Water Intake recommendation
            - Lifestyle & Habit suggestions
            - BMI classification and target range

            Keep your response factual, structured, and motivational.
            """.formatted(
                first.getCalories(), first.getFat(), first.getCarbohydrates(), first.getProtein(),
                user.getHeight(), user.getWeight(), user.getAge(), user.getGender(), user.getBmi(),first.getFoodName()
        );

        return aiService.call(prompt);
    }

    // 🔹 Utility to extract clean JSON from AI text
    private String extractJson(String text) {
        int start = text.indexOf("{");
        int end = text.lastIndexOf("}");
        if (start != -1 && end != -1 && end > start) {
            return text.substring(start, end + 1);
        }
        throw new IllegalArgumentException("No valid JSON found in AI response.");
    }
}
