# Automated Banking System (Scaffold)

This repository contains a minimal scaffold for an Automated Banking System implementing a microservices-based architecture.

Included components:

- backend/transaction-service — Spring Boot microservice (transactions) using Spring Data JPA (Hibernate) with H2 for quick local testing.
- frontend/react-portal — Minimal React portal skeleton to interact with the transaction service.
- frontend/chatbot-service — Simple Node.js Express chatbot endpoint (echo) to be extended.
- infra/docker-compose.yml — Placeholder compose file to coordinate services.

What I created:
- A runnable Spring Boot transaction microservice (Maven) with endpoints to create and list transactions.
- A small Node/Express chatbot skeleton exposing POST /chat.
- A React skeleton with a single component that can call the transaction service.

How to run the transaction microservice locally (quick):

1. Install Java 17+ and Maven.
2. cd backend/transaction-service
3. mvn spring-boot:run

The transaction service will start on port 8080 by default.

How to run the chatbot locally:

1. cd frontend/chatbot-service
2. npm install
3. node index.js

How to run the React portal:

1. cd frontend/react-portal
2. npm install
3. npm start

Notes and next steps:
- This is a scaffold to accelerate development. Add authentication, gateway, more microservices (accounts, auth, notifications), Dockerfiles, CI, tests, and strong security controls as the next steps.

