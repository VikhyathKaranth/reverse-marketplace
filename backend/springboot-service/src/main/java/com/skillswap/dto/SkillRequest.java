
package com.skillswap.dto;

import com.skillswap.entity.SkillType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class SkillRequest {

    @NotBlank(message = "Skill name is required")
    private String skillName;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;

    @NotNull(message = "Skill type is required")
    private SkillType skillType;

    @NotBlank(message = "Experience level is required")
    private String experienceLevel;

    public SkillRequest() {
    }

    public SkillRequest(String skillName, String description,
                        SkillType skillType, String experienceLevel) {
        this.skillName = skillName;
        this.description = description;
        this.skillType = skillType;
        this.experienceLevel = experienceLevel;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public SkillType getSkillType() {
        return skillType;
    }

    public void setSkillType(SkillType skillType) {
        this.skillType = skillType;
    }

    public String getExperienceLevel() {
        return experienceLevel;
    }

    public void setExperienceLevel(String experienceLevel) {
        this.experienceLevel = experienceLevel;
    }
}
