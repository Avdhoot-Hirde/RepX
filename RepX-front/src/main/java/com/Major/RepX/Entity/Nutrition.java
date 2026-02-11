package com.Major.RepX.Entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "nutrition")
public class Nutrition {

    @Id
    private String id;
    private String meal;
    private String foodName;
    private double calories;
    private double protein;
    private double carbohydrates;
    private double fat;

    public String getMeal() {
        return meal;
    }

    public void setMeal(String meal) {
        this.meal = meal;
    }



    public String getFoodName() {
        return foodName;
    }

    public void setFoodName(String foodName) {
        this.foodName = foodName;
    }

    // Getters and setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public double getCalories() { return calories; }
    public void setCalories(double calories) { this.calories = calories; }

    public double getProtein() { return protein; }
    public void setProtein(double protein) { this.protein = protein; }

    public double getCarbohydrates() { return carbohydrates; }
    public void setCarbohydrates(double carbohydrates) { this.carbohydrates = carbohydrates; }

    public double getFat() { return fat; }
    public void setFat(double fat) { this.fat = fat; }

    public boolean equalsIgnoreCase(String foodname) {
        return this.foodName.equalsIgnoreCase(foodname);
    }
}
