
package com.skillswap.repository;

import com.skillswap.entity.Skill;
import com.skillswap.entity.SkillType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Long> {

    // Find all skills belonging to a user
    List<Skill> findByUserId(Long userId);

    // Find skills based on their type
    List<Skill> findBySkillType(SkillType skillType);

    // Find skills offered by a particular user
    List<Skill> findByUserIdAndSkillType(
            Long userId,
            SkillType skillType
    );

    // Search skills by name
    List<Skill> findBySkillNameContainingIgnoreCase(String skillName);

    // Find skills by name and type
    List<Skill> findBySkillNameContainingIgnoreCaseAndSkillType(
            String skillName,
            SkillType skillType
    );
}
