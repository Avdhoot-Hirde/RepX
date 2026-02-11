package com.Major.RepX.Controller;

import com.Major.RepX.Entity.Workout;
import com.Major.RepX.Service.WorkoutService;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/workouts") // <- plural to match frontend
public class WorkoutController {

    @Autowired
    private WorkoutService workoutService;

    // Add a workout
    @PostMapping
    public ResponseEntity<?> addWorkout(@RequestBody Workout workout){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        workoutService.addWorkout(workout, email);
        return new ResponseEntity<>(workout, HttpStatus.CREATED);
    }

    // Get all workouts
    @GetMapping
    public ResponseEntity<?> getWorkouts(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        List<Workout> workouts = workoutService.getWorkOut(email);
        if(workouts == null || workouts.isEmpty()){
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(workouts, HttpStatus.OK);
    }

    // Get data for graph
    @GetMapping("/graph")
    public ResponseEntity<?> getGraphData(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        List<Workout> workouts = workoutService.getWorkOut(email);

        if(workouts == null || workouts.isEmpty()){
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

        List<Map<String, Object>> graphData = workouts.stream()
                .map(w -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("time", w.getDate() != null ? w.getDate().toString() : "");
                    map.put("sets", w.getSets());
                    map.put("reps", w.getReps());
                    map.put("weight", w.getWeight());
                    return map;
                })
                .collect(Collectors.toList());

        return new ResponseEntity<>(graphData, HttpStatus.OK);
    }

    // Update a workout
    @PutMapping("/{id}")
    public ResponseEntity<?> updateWorkout(@RequestBody Workout workout, @PathVariable ObjectId id){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        try{
            workoutService.updateWorkOut(workout, email, id);
        } catch(Exception e){
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(HttpStatus.OK);
    }

    // Delete a workout
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWorkout(@PathVariable String id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        try {
            boolean removed = workoutService.deleteWorkOut(email, new ObjectId(id)); // ✅ manually convert here
            if (!removed) {
                return new ResponseEntity<>("Workout not found", HttpStatus.NOT_FOUND);
            }
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (IllegalArgumentException e) {
            // invalid ObjectId format
            return new ResponseEntity<>("Invalid workout ID", HttpStatus.BAD_REQUEST);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>("Error deleting workout: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

}
