# PaySnap

A full-stack digital wallet application built with **React** and **Spring Boot** that enables users to securely manage digital wallets and perform financial transactions. The application provides a secure authentication system, wallet management, fund transfers, and transaction tracking through a RESTful API and a modern React-based user interface.

## Features

- User registration and login
- Secure authentication with Spring Security
- Create and manage multiple wallets
- Deposit and withdraw funds
- Transfer money between wallets using IBAN
- View wallet balance and transaction history
- Custom IBAN validation
- RESTful API architecture
- Responsive and user-friendly interface

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- Flyway
- Lombok
- MapStruct

### Frontend
- React
- Material UI
- React Router
- Axios

## Project Structure

```
PaySnap/
├── backend/
└── frontend/
```

## Getting Started

### Prerequisites

- Java 17+
- Node.js
- PostgreSQL
- Maven

### Backend

1. Clone the repository.
2. Configure the PostgreSQL database.
3. Update the database credentials in `application.properties` or `application.yml`.
4. Run the Spring Boot application.

### Frontend

```bash
cd frontend
npm install
npm start
```

## API Features

- Authentication APIs
- Wallet Management APIs
- Deposit & Withdrawal APIs
- Fund Transfer APIs
- Transaction History APIs

## Custom IBAN Validation

The application includes a custom annotation for validating IBAN numbers.

```java
@ValidIban(message = "{iban.valid}")
private String iban;
```

## Technologies Used

- React
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- Flyway
- MapStruct
- Lombok
- Material UI
- REST API

## Future Enhancements

- Email verification
- Password reset
- Admin dashboard
- Docker support
- CI/CD integration

## License

This project is developed for learning and portfolio purposes.