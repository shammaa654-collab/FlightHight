// database/database.js
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "sqluser",
  password: "password",
  database: "FlightHigh_db"
});

// Connect to DB
db.connect((err) => {
  if (err) {
    console.log("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to FlightHigh_db");
  }
});

// Export all database functions
module.exports = {
  
  // USERS
  getUserByEmail(email) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM user WHERE Email = ?",
        [email],
        (err, result) => {
          if (err) return reject(err);
          resolve(result[0] || null);
        }
      );
    });
  },

  createUser(name, email, password) {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO user (Name, Email, Password) VALUES (?, ?, ?)",
        [name, email, password],
        (err) => {
          if (err) return reject(err);
          resolve(true);
        }
      );
    });
  },

  getUserById(id) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM user WHERE User_ID = ?",
        [id],
        (err, result) => {
          if (err) return reject(err);
          resolve(result[0] || null);
        }
      );
    });
  },

  // FLIGHTS
  getAllFlights() {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM Flights", (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  },

  searchFlights(from, to) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM Flights WHERE origion = ? AND destination = ?",
        [from, to],
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
    });
  },

  getFlightById(id) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM Flights WHERE flight_ID = ?",
        [id],
        (err, result) => {
          if (err) return reject(err);
          resolve(result[0] || null);
        }
      );
    });
  },

  // BOOKINGS
  bookFlight(userId, flightId, seats) {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO Booking (user_ID, Flight_ID, Seats) VALUES (?, ?, ?)",
        [userId, flightId, seats],
        (err) => {
          if (err) return reject(err);
          resolve(true);
        }
      );
    });
  },

  // DASHBOARD
  getUserStats(userId) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT COUNT(*) AS totalBookings FROM Booking WHERE user_ID = ?",
        [userId],
        (err, result) => {
          if (err) return reject(err);
          resolve(result[0]);
        }
      );
    });
  },

  getUserBookings(userId) {
    return new Promise((resolve, reject) => {
      db.query(
        `SELECT Booking.*, Flights.origion, Flights.destination, Flights.date, Flights.Price
         FROM Booking
         JOIN Flights ON Flights.flight_ID = Booking.Flight_ID
         WHERE Booking.user_ID = ?`,
        [userId],
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
    });
  }
};
