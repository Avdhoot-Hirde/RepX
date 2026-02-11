package com.Major.RepX.Service;

import com.Major.RepX.Entity.GeminiResponse;
import com.Major.RepX.Entity.Nutrition;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;
@Service
public class AiService {

    @Value("${gemini.api.url}")
    private String url;

    @Value("${gemini.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate;

    public AiService() {
        this.restTemplate = new RestTemplate();
    }

    public String call(String prompt) {
        // Prepare the request body (same structure as Gemini expects)
        Map<String, Object> requestBody = Map.of(
                "contents", new Object[]{
                        Map.of("parts", new Object[]{
                                Map.of("text", prompt)
                        })
                }
        );

        // Set headers


        // Gemini requires Authorization as a Bearer token
        // Append ?key=... to URL instead of using Bearer token
        String finalUrl = url+apiKey;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);

// Make POST request
        ResponseEntity<GeminiResponse> response = restTemplate.exchange(
                finalUrl,
                HttpMethod.POST,
                requestEntity,
                GeminiResponse.class
        );
         GeminiResponse geminiResponse = response.getBody();
        String text = geminiResponse.getCandidates().get(0).getContent().getParts().get(0).getText();
        return text;
    }
}
