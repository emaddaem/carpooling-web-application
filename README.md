# Carpooling Web Application

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)

## Introduction

This is a carpooling web application developed using Node.js, Express.js, React, and MySQL. It provides a platform for users to offer and find rides, manage bookings, and leave reviews. The application is designed to be user-friendly and efficient, making it easy for users to arrange shared rides.

## Features

- **User Authentication**: Secure login and registration system.
- **Ride Listings**: Detailed listings with information about the ride, driver, and vehicle.
- **Search and Filter**: Advanced search and filter options to find the perfect ride.
- **User Profiles**: Manage your profile, listings, and bookings.
- **Admin Dashboard**: Manage users, rides, bookings, and site content.
- **Review System**: Leave and view reviews for drivers and passengers.

## Installation

### Prerequisites

- Node.js and npm installed on your machine.
- MySQL database set up.

### Steps

1. **Clone the Repository**

```bash
git clone https://github.com/redaction-crypto/Carpooling-web-app.git
cd carpooling-app
```

2. **Install Dependencies**

Navigate to the `admin`, `client`, and `server` directories and install the dependencies.

```bash
cd admin
npm install

cd ../client
npm install

cd ../server
npm install
```

3. **Environment Setup**

Copy the `.env.example` file to `.env` in the `admin`, `client`, and `server` directories and configure your database settings. The database management system (DBMS) used here is MySQL.

```bash
cp .env.example .env
```

4. **Run Migrations**

Ensure your MySQL database is running and execute the migrations.

```bash
# Navigate to the server directory
cd server
npx sequelize-cli db:migrate
```

5. **Start the Servers**

Start the development servers for the admin, client, and server.

```bash
# In the admin directory
npm start

# In the client directory
npm start

# In the server directory
npm start
```

## Usage

1. **Access the Application**

Open your browser and navigate to `http://localhost:3000` for the client application and `http://localhost:5000` for the admin dashboard.

2. **Admin Dashboard**

Access the admin dashboard at `http://localhost:5000/admin`.

## Contributing

We welcome contributions from the community! If you'd like to contribute, please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature-branch`).
3. Make your changes and commit them (`git commit -am 'Add new feature'`).
4. Push to the branch (`git push origin feature-branch`).
5. Create a new Pull Request.

Happy coding! 🚗💻