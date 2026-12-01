
package com.skillswap.repository;

import com.skillswap.entity.Exchange;
import com.skillswap.entity.ExchangeStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExchangeRepository extends JpaRepository<Exchange, Long> {

    // Find exchanges sent or received by a user
    List<Exchange> findByRequester_IdOrReceiver_Id(
            Long requesterId,
            Long receiverId
    );

    // Find exchanges by status
    List<Exchange> findByStatus(ExchangeStatus status);

    // Find pending requests received by a user
    List<Exchange> findByReceiver_IdAndStatus(
            Long receiverId,
            ExchangeStatus status
    );

    // Find requests sent by a user
    List<Exchange> findByRequester_Id(Long requesterId);

    // Check whether a pending exchange already exists
    boolean existsByRequester_IdAndReceiver_IdAndOfferedSkill_IdAndRequestedSkill_IdAndStatus(
            Long requesterId,
            Long receiverId,
            Long offeredSkillId,
            Long requestedSkillId,
            ExchangeStatus status
    );
}
