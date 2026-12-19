
package backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/api/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Hello from Spring Boot!");
    }

    @GetMapping("/api/status")
    public Map<String, String> status() {
        return Map.of(
            "status", "Backend is running",
            "application", "Spring Boot"
        );
    }
}
