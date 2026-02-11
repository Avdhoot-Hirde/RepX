package com.Major.RepX.Service;

import com.Major.RepX.Entity.User;
import com.Major.RepX.Entity.Workout;
import com.Major.RepX.Repository.WorkoutRepository;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class WorkoutService {

    @Autowired
    private UserService userService;

    @Autowired
    private WorkoutRepository workoutRepository;

    @Transactional
    public void addWorkout(Workout workout, String email) {
        try{
            User user = userService.findByEmail(email);
            workout.setDate(LocalDateTime.now().toLocalDate());
            workoutRepository.save(workout);
            user.getWorkoutList().add(workout);
            userService.saveUser(user);
        }catch(Exception e){
            System.out.println(e);
            throw new RuntimeException("Failed to add workout: " ,e);
        }
    }

    public List<Workout> getWorkOut(String email) {
        User user=userService.findByEmail(email);
        return user.getWorkoutList();
    }

    @Transactional
    public void updateWorkOut(Workout workout, String email, ObjectId id) {
        try{
            User user=userService.findByEmail(email);
            List<Workout> workouts=user.getWorkoutList().stream().filter(w->w.getId().equals(id)).toList();
            if(workouts.isEmpty())
                throw new RuntimeException("Workout not found");
            for (Workout w : workouts) {
                if (w.getId().equals(id)) {

                    if (workout.getName() != null && !workout.getName().isEmpty()) {
                        w.setName(workout.getName());
                    }
                    if (workout.getReps() > 0) {
                        w.setReps(workout.getReps());
                    }
                    if (workout.getSets() > 0) {
                        w.setSets(workout.getSets());
                    }
                    if (workout.getWeight() > 0) {
                        w.setWeight(workout.getWeight());
                    }

                    w.setDate(LocalDateTime.now().toLocalDate());
                    workoutRepository.save(w);
                }
            }
        }catch(Exception e){
            System.out.println(e);
            throw new RuntimeException("Failed to update workout: " ,e);
        }
    }

    @Transactional
    public boolean deleteWorkOut(String email, ObjectId id) {
        boolean removed = false;
        try {
            User user = userService.findByEmail(email);
            if (user == null) {
                throw new RuntimeException("User not found");
            }

            // ✅ Match workouts by ID (string-safe comparison)
            boolean exists = user.getWorkoutList().stream()
                    .anyMatch(w -> w.getId().toString().equals(id.toString()));

            if (!exists) {
                System.out.println("⚠️ Workout not found for ID: " + id);
                throw new RuntimeException("Workout not found");
            }

            // ✅ Remove from user's workout list
            removed = user.getWorkoutList().removeIf(
                    w -> w.getId().toString().equals(id.toString())
            );

            // ✅ Remove from workout repository (if separately stored)
            workoutRepository.deleteById(id);

            // ✅ Save updated user
            userService.saveUser(user);

            System.out.println("✅ Workout deleted successfully: " + id);
        } catch (Exception e) {
            System.out.println("❌ Error deleting workout: " + e.getMessage());
            throw new RuntimeException("Failed to delete workout: ", e);
        }
        return removed;
    }

}
