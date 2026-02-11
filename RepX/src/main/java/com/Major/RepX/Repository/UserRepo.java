package com.Major.RepX.Repository;

import com.Major.RepX.Entity.User;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;


public interface UserRepo extends MongoRepository<User, ObjectId> {

    User findByEmail(String username);

    User findByUserName(String username);

    void deleteByEmail(String email);
}
