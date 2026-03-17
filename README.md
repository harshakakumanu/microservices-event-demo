# Microservices Event Demo

A showpiece event-driven architecture starter that models order, inventory, and notification services around a shared domain event contract. The goal is to present clear ownership boundaries and async flow without heavy framework noise.

![Microservices Event Preview](docs/assets/preview.svg)

## Portfolio Value

- demonstrates architecture thinking around event contracts and service responsibilities
- useful for discussions about Kafka, SNS/SQS, Pub/Sub, and eventual consistency
- gives your profile a clean distributed-systems story

## Features

- shared `DomainEvent` contract
- order service emits `order.created`
- inventory service reserves stock from order events
- notification service builds customer-facing messages
- lightweight Node test covering the full flow

## Architecture

```mermaid
flowchart LR
    A[order-service] -->|order.created| B[event bus]
    B --> C[inventory-service]
    B --> D[notification-service]
    C --> E[stock reservation]
    D --> F[customer message]
```

## Local Run

```bash
npm test
```
