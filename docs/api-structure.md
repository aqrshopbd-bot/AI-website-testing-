# API Structure

This document defines the API structure for the microservices in the betting platform. The APIs are designed to be RESTful and follow a consistent naming convention. All APIs are secured with JWT-based authentication.

## Authentication Service

-   `POST /auth/register`: Register a new user.
-   `POST /auth/login`: Authenticate a user and generate a JWT.
-   `POST /auth/refresh`: Refresh an expired JWT.
-   `POST /auth/logout`: Invalidate a user's session.

## User Profile Service

-   `GET /users/me`: Get the profile of the currently authenticated user.
-   `PUT /users/me`: Update the profile of the currently authenticated user.
-   `GET /users/me/bets`: Get the betting history of the currently authenticated user.
-   `GET /admin/users`: Get a list of all users (Admin only).
-   `GET /admin/users/{userId}`: Get the profile of a specific user (Admin only).
-   `PUT /admin/users/{userId}`: Update the profile of a specific user (Admin only).

## Wallet & Ledger Service

-   `GET /wallet`: Get the wallet balance of the currently authenticated user.
-   `POST /wallet/deposit`: Initiate a deposit into the user's wallet.
-   `POST /wallet/withdraw`: Initiate a withdrawal from the user's wallet.
-   `GET /wallet/transactions`: Get a list of all transactions for the currently authenticated user.
-   `GET /admin/ledgers`: Get a list of all transactions in the system (Admin only).

## Betting Engine Service

-   `POST /bets`: Place a new bet.
-   `GET /bets`: Get a list of all bets for the currently authenticated user.
-   `GET /bets/{betId}`: Get the details of a specific bet.
-   `GET /admin/bets`: Get a list of all bets in the system (Admin only).
-   `POST /admin/bets/settle/{betId}`: Manually settle a bet (Admin only).

## Odds Management Service

-   `GET /events`: Get a list of all available events.
-   `GET /events/{eventId}/markets`: Get a list of all markets for a specific event.
-   `GET /markets/{marketId}/odds`: Get the latest odds for a specific market.
-   `POST /admin/events`: Create a new event (Admin only).
-   `PUT /admin/events/{eventId}`: Update an existing event (Admin only).
-   `POST /admin/markets`: Create a new market (Admin only).
-   `PUT /admin/markets/{marketId}`: Update an existing market (Admin only).

## WebSocket API

The WebSocket API is used for real-time communication between the frontend and the backend.

-   **Channels**:
    -   `odds`: For receiving real-time odds updates.
    -   `wallet`: For receiving real-time wallet balance updates.
    -   `notifications`: For receiving real-time notifications.
-   **Events**:
    -   `subscribe`: Subscribe to a channel.
    -   `unsubscribe`: Unsubscribe from a channel.
    -   `odds:update`: Sent by the server when odds are updated.
    -   `wallet:update`: Sent by the server when the wallet balance is updated.
    -   `notification:new`: Sent by the server when a new notification is available.
