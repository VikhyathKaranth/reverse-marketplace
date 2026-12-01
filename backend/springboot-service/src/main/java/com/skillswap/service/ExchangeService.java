
package com.skillswap.service;

import com.skillswap.dto.ExchangeRequest;
import com.skillswap.dto.ExchangeResponse;
import com.skillswap.entity.Exchange;
import com.skillswap.entity.ExchangeStatus;
import com.skillswap.entity.Skill;
import com.skillswap.entity.SkillType;
import com.skillswap.entity.User;
import com.skillswap.repository.ExchangeRepository;
import com.skillswap.repository.SkillRepository;
import com.skillswap.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class ExchangeService {

    private final ExchangeRepository exchangeRepository;
    private final UserRepository userRepository;
    private final SkillRepository skillRepository;

    public ExchangeService(
            ExchangeRepository exchangeRepository,
            UserRepository userRepository,
            SkillRepository skillRepository) {

        this.exchangeRepository = exchangeRepository;
        this.userRepository = userRepository;
        this.skillRepository = skillRepository;
    }

    // Create a new exchange request
    public ExchangeResponse createExchange(ExchangeRequest request) {

        User requester = findUserById(request.getRequesterId());

        User receiver = findUserById(request.getReceiverId());

        Skill offeredSkill = findSkillById(request.getOfferedSkillId());

        Skill requestedSkill = findSkillById(request.getRequestedSkillId());

        // A user cannot request an exchange with themselves
        if (requester.getId().equals(receiver.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "You cannot exchange skills with yourself"
            );
        }

        // Check whether offered skill belongs to requester
        if (!offeredSkill.getUser().getId().equals(requester.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Offered skill does not belong to requester"
            );
        }

        // Check whether requested skill belongs to receiver
        if (!requestedSkill.getUser().getId().equals(receiver.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Requested skill does not belong to receiver"
            );
        }

        // Validate skill types
        if (offeredSkill.getSkillType() != SkillType.OFFERING ||
                requestedSkill.getSkillType() != SkillType.OFFERING) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Both selected skills must be offered by their owners"
            );
        }

        Exchange exchange = new Exchange();

        exchange.setRequester(requester);
        exchange.setReceiver(receiver);
        exchange.setOfferedSkill(offeredSkill);
        exchange.setRequestedSkill(requestedSkill);
        exchange.setMessage(request.getMessage());
        exchange.setStatus(ExchangeStatus.PENDING);

        Exchange savedExchange = exchangeRepository.save(exchange);

        return convertToResponse(savedExchange);
    }

    // Get all exchange requests
    @Transactional(readOnly = true)
    public List<ExchangeResponse> getAllExchanges() {

        return exchangeRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get exchange by ID
    @Transactional(readOnly = true)
    public ExchangeResponse getExchangeById(Long exchangeId) {

        Exchange exchange = findExchangeById(exchangeId);

        return convertToResponse(exchange);
    }

    // Get all exchanges involving a particular user
    @Transactional(readOnly = true)
    public List<ExchangeResponse> getExchangesByUserId(Long userId) {

        findUserById(userId);

        return exchangeRepository
                .findByRequester_IdOrReceiver_Id(userId, userId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Accept or reject an exchange request
    public ExchangeResponse updateExchangeStatus(
            Long exchangeId,
            ExchangeStatus status) {

        Exchange exchange = findExchangeById(exchangeId);

        if (exchange.getStatus() != ExchangeStatus.PENDING) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only pending exchanges can be updated"
            );
        }

        if (status != ExchangeStatus.ACCEPTED &&
                status != ExchangeStatus.REJECTED) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid status. Use ACCEPTED or REJECTED"
            );
        }

        exchange.setStatus(status);

        Exchange updatedExchange = exchangeRepository.save(exchange);

        return convertToResponse(updatedExchange);
    }

    // Cancel an exchange request
    public ExchangeResponse cancelExchange(Long exchangeId) {

        Exchange exchange = findExchangeById(exchangeId);

        if (exchange.getStatus() != ExchangeStatus.PENDING) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only pending exchanges can be cancelled"
            );
        }

        exchange.setStatus(ExchangeStatus.CANCELLED);

        return convertToResponse(
                exchangeRepository.save(exchange)
        );
    }

    // Delete an exchange request
    public void deleteExchange(Long exchangeId) {

        Exchange exchange = findExchangeById(exchangeId);

        exchangeRepository.delete(exchange);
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

    // Find exchange
    private Exchange findExchangeById(Long exchangeId) {

        return exchangeRepository.findById(exchangeId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Exchange not found with ID: " + exchangeId
                        )
                );
    }

    // Convert Entity into DTO
    private ExchangeResponse convertToResponse(Exchange exchange) {

        ExchangeResponse response = new ExchangeResponse();

        response.setId(exchange.getId());
        response.setRequesterId(exchange.getRequester().getId());
        response.setReceiverId(exchange.getReceiver().getId());
        response.setOfferedSkillId(exchange.getOfferedSkill().getId());
        response.setRequestedSkillId(exchange.getRequestedSkill().getId());
        response.setMessage(exchange.getMessage());
        response.setStatus(exchange.getStatus());

        return response;
    }
}
