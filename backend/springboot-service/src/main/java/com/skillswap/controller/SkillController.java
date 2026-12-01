
package com.skillswap.controller;

import com.skillswap.dto.SkillRequest;
import com.skillswap.dto.SkillResponse;
import com.skillswap.service.SkillService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin(origins = "http://localhost:5173")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    // Add a new skill for a user
    @PostMapping("/users/{userId}")
    public ResponseEntity<SkillResponse> addSkill(
            @PathVariable Long userId,
            @Valid @RequestBody SkillRequest request) {

        SkillResponse skill = skillService.addSkill(userId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(skill);
    }

    // Get all skills
    @GetMapping
    public ResponseEntity<?> getAllSkills() {
        return ResponseEntity.ok(skillService.getAllSkills());
    }

    // Get all skills belonging to a particular user
    @GetMapping("/users/{userId}")
    public ResponseEntity<?> getUserSkills(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                skillService.getSkillsByUserId(userId)
        );
    }

    // Get skill by ID
    @GetMapping("/{skillId}")
    public ResponseEntity<SkillResponse> getSkillById(
            @PathVariable Long skillId) {

        return ResponseEntity.ok(
                skillService.getSkillById(skillId)
        );
    }

    // Update skill
    @PutMapping("/{skillId}")
    public ResponseEntity<SkillResponse> updateSkill(
            @PathVariable Long skillId,
            @Valid @RequestBody SkillRequest request) {

        return ResponseEntity.ok(
                skillService.updateSkill(skillId, request)
        );
    }

    // Delete skill
    @DeleteMapping("/{skillId}")
    public ResponseEntity<Void> deleteSkill(
            @PathVariable Long skillId) {

        skillService.deleteSkill(skillId);

        return ResponseEntity.noContent().build();
    }
}

