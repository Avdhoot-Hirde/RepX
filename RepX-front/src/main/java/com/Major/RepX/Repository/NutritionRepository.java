package com.Major.RepX.Repository;

import com.Major.RepX.Entity.Nutrition;
import com.mongodb.client.MongoDatabase;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface NutritionRepository extends MongoRepository<Nutrition,String> {
    void deleteByFoodName(String foodName);
}
