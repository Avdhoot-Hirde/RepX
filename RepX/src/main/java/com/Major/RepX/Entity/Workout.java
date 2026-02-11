package com.Major.RepX.Entity;

import lombok.Data;
import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "workout")
public class Workout {
    @Id
    private ObjectId id;
    private String name;
    private int sets;
    private int reps;
    private int weight;
    private LocalDate date;

    public Workout() {
    }

    public Workout(int weight, int reps, int sets, String name) {
        this.weight = weight;
        this.reps = reps;
        this.sets = sets;
        this.name = name;
    }

    public Workout(int weight, int sets, int reps, String name, ObjectId id) {
        this.weight = weight;
        this.sets = sets;
        this.reps = reps;
        this.name = name;
        this.id = id;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public ObjectId getId() {
        return id;
    }

    public void setId(ObjectId id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getReps() {
        return reps;
    }

    public void setReps(int reps) {
        this.reps = reps;
    }

    public int getSets() {
        return sets;
    }

    public void setSets(int sets) {
        this.sets = sets;
    }

    public int getWeight() {
        return weight;
    }

    public void setWeight(int weight) {
        this.weight = weight;
    }

}
