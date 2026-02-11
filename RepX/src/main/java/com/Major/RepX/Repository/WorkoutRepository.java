package com.Major.RepX.Repository;

import com.Major.RepX.Entity.Workout;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface WorkoutRepository extends MongoRepository<Workout, ObjectId> {
}
