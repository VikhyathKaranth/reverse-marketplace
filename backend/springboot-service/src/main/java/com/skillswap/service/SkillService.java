
package com.skillswap.service;

import com.skillswap.dto.SkillRequest;
import com.skillswap.dto.SkillResponse;
import com.skillswap.entity.Skill;
import com.skillswap.entity.User;
import com.skillswap.repository.SkillRepository;
import com.skillswap.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class SkillService {

    private final SkillRepository skillRepository;
    private final UserRepository userRepository;

    public SkillService(
            SkillRepository skillRepository,
            UserRepository userRepository) {

        this.skillRepository = skillRepository;
        this.userRepository = userRepository;
    }

    // Add a skill to a user's profile
    public SkillResponse addSkill(
            Long userId,
            SkillRequest request) {

        User user = findUserById(userId);

        Skill skill = new Skill();

        skill.setSkillName(request.getSkillName());
        skill.setDescription(request.getDescription());
        skill.setSkillType(request.getSkillType());
        skill.setExperienceLevel(request.getExperienceLevel());
        skill.setUser(user);

        Skill savedSkill = skillRepository.save(skill);

        return convertToResponse(savedSkill);
    }

    // Get all skills
    @Transactional(readOnly = true)
    public List<SkillResponse> getAllSkills() {

        return skillRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get skills belonging to a particular user
    @Transactional(readOnly = true)
    public List<SkillResponse> getSkillsByUserId(Long userId) {

        findUserById(userId);

        return skillRepository.findByUserId(userId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get skill by ID
    @Transactional(readOnly = true)
    public SkillResponse getSkillById(Long skillId) {

        Skill skill = findSkillById(skillId);

        return convertToResponse(skill);
    }

    // Update skill
    public SkillResponse updateSkill(
            Long skillId,
            SkillRequest request) {

        Skill skill = findSkillById(skillId);

        skill.setSkillName(request.getSkillName());
        skill.setDescription(request.getDescription());
        skill.setSkillType(request.getSkillType());
        skill.setExperienceLevel(request.getExperienceLevel());

        Skill updatedSkill = skillRepository.save(skill);

        return convertToResponse(updatedSkill);
    }

    // Delete skill
    public void deleteSkill(Long skillId) {

        Skill skill = findSkillById(skillId);

        skillRepository.delete(skill);
    }

    // Find user
    private User findUserById(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "User not found with ID: " + userId
                        )
                );
    }

    // Find skill
    private Skill findSkillById(Long skillId) {

        return skillRepository.findById(skillId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Skill not found with ID: " + skillId
                        )
                );
    }

    // Convert Entity into DTO
    private SkillResponse convertToResponse(Skill skill) {

        SkillResponse response = new SkillResponse();

        response.setId(skill.getId());
        response.setSkillName(skill.getSkillName());
        response.setDescription(skill.getDescription());
        response.setSkillType(skill.getSkillType());
        response.setExperienceLevel(skill.getExperienceLevel());
        response.setUserId(skill.getUser().getId());

        return response;
    }
}
