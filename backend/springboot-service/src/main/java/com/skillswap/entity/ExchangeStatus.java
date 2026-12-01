
package com.skillswap.entity;

public enum ExchangeStatus {

    // Request has been sent and is awaiting a response
    PENDING,

    // Receiver has accepted the request
    ACCEPTED,

    // Receiver has rejected the request
    REJECTED,

    // Request has been cancelled
    CANCELLED,

    // Both users have completed the exchange
    COMPLETED
}
