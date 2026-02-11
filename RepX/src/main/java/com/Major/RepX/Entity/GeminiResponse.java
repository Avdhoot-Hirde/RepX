package com.Major.RepX.Entity;

import java.util.*;

public class GeminiResponse {
    private List<Candidate> candidates;

    // getters and setters

    public List<Candidate> getCandidates() {
        return candidates;
    }

    public void setCandidates(List<Candidate> candidates) {
        this.candidates = candidates;
    }

    public static class Candidate {
        private Content content;
        // getters and setters

        public Content getContent() {
            return content;
        }

        public void setContent(Content content) {
            this.content = content;
        }
    }

    public static class Content {
        private List<Part> parts;
        // getters and setters

        public List<Part> getParts() {
            return parts;
        }

        public void setParts(List<Part> parts) {
            this.parts = parts;
        }
    }

    public static class Part {
        private String text;
        // getters and setters

        public String getText() {
            return text;
        }

        public void setText(String text) {
            this.text = text;
        }
    }
}

