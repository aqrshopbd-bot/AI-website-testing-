# Service Interaction Diagram

This document illustrates the interactions between the various microservices in the betting platform. The diagram shows the flow of communication for key user actions, such as placing a bet, and highlights the use of both synchronous and asynchronous communication patterns.

## Communication Patterns

- **Synchronous Communication (REST APIs)**: Used for request/response interactions where an immediate response is required. For example, when a user requests their account balance, the API Gateway makes a synchronous call to the User Profile Service.
- **Asynchronous Communication (Message Broker)**: Used for event-driven communication where a guaranteed response is not required, or for decoupling services. For example, when a bet is settled, the Betting Engine Service publishes an event to a message broker, which is then consumed by the Notification Service and the Wallet & Ledger Service.

## Interaction Diagram (Logical)

```
[User] -> [Frontend]

[Frontend] -> [API Gateway] (REST/WebSocket)

[API Gateway] -> [Authentication Service] (REST) - for login/registration
[API Gateway] -> [User Profile Service] (REST) - for user data
[API Gateway] -> [Wallet & Ledger Service] (REST) - for balance, transactions
[API Gateway] -> [Betting Engine Service] (REST) - for placing bets
[API Gateway] -> [Odds Management Service] (REST) - for getting odds

[Betting Engine Service] -> [Kafka/RabbitMQ] (Publishes BetPlaced event)
[Wallet & Ledger Service] <- [Kafka/RabbitMQ] (Consumes BetPlaced event to debit wallet)

[Odds Management Service] -> [Kafka/RabbitMQ] (Publishes OddsUpdated event)
[Frontend] <- [API Gateway] <- [Real-time Service] <- [Kafka/RabbitMQ] (Consumes OddsUpdated event and pushes to client via WebSocket)

[Betting Engine Service] -> [Kafka/RabbitMQ] (Publishes BetSettled event)
[Wallet & Ledger Service] <- [Kafka/RabbitMQ] (Consumes BetSettled event to credit/debit wallet)
[Notification Service] <- [Kafka/RabbitMQ] (Consumes BetSettled event to notify user)
[User Profile Service] <- [Kafka/RabbitMQ] (Consumes BetSettled event to update user betting history)
```

## Key Scenarios

### 1. User Places a Bet

1.  The user places a bet through the **Frontend**.
2.  The **Frontend** sends a request to the **API Gateway**.
3.  The **API Gateway** authenticates the request and forwards it to the **Betting Engine Service**.
4.  The **Betting Engine Service** validates the bet and publishes a `BetPlaced` event to the message broker.
5.  The **Wallet & Ledger Service** consumes the `BetPlaced` event and debits the user's wallet.
6.  The **Betting Engine Service** confirms the bet placement to the user through the **API Gateway**.

### 2. Odds are Updated

1.  The **Odds Management Service** receives updated odds from an external provider.
2.  It publishes an `OddsUpdated` event to the message broker.
3.  A **Real-time Service** (part of the Node.js backend) consumes the `OddsUpdated` event.
4.  The **Real-time Service** pushes the updated odds to the **Frontend** via WebSocket through the **API Gateway**.

### 3. Bet is Settled

1.  The **Betting Engine Service** determines the outcome of a bet.
2.  It publishes a `BetSettled` event to the message broker.
3.  The **Wallet & Ledger Service** consumes the `BetSettled` event and updates the user's wallet (credit for a win, no change for a loss).
4.  The **Notification Service** consumes the `BetSettled` event and sends a notification to the user.
5.  The **User Profile Service** consumes the `BetSettled` event to update its own read-only, non-authoritative copy of the user's betting history for quick retrieval.
