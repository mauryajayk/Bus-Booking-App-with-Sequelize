const express = require("express");
const { Sequelize, DataTypes, Op } = require("sequelize");

const app = express();
app.use(express.json());

const sequelize = new Sequelize(
  "bus_bookingnew",
  "root",
  "Indian@2040",
  {
    host: "localhost",
    dialect: "mysql"
  }
);

sequelize
  .authenticate()
  .then(() => {
    console.log("Database Connected Successfully");
  })
  .catch((err) => {
    console.log("Connection Error:", err);
  });

  const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
});

const Bus = sequelize.define("Bus", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  busNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },
  totalSeats: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  availableSeats: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

const Booking = sequelize.define("Booking", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  seatNumber: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

const Payment = sequelize.define("Payment", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  amountPaid: {
    type: DataTypes.DECIMAL(10, 2)
  },
  paymentStatus: {
    type: DataTypes.STRING
  }
});

sequelize
  .sync()
  .then(() => {
    console.log("Tables Created Successfully");
  })
  .catch((err) => {
    console.log(err);
  });

  async function insertSampleData() {
  await User.bulkCreate([
    {
      name: "Ajay Maurya",
      email: "ajay@gmail.com"
    },
    {
      name: "Virat Kohli",
      email: "virat@gmail.com"
    },
    {
      name: "MS Dhoni",
      email: "dhoni@gmail.com"
    }
  ]);

  await Bus.bulkCreate([
    {
      busNumber: "UP65AB1234",
      totalSeats: 50,
      availableSeats: 25
    },
    {
      busNumber: "UP65XY5678",
      totalSeats: 40,
      availableSeats: 8
    }
  ]);

  console.log("Sample Data Inserted");
}

// Run only once
// insertSampleData();

async function getUsers() {
  const users = await User.findAll();
  console.log(users);
}

// getUsers();

async function getAvailableBuses() {
  const buses = await Bus.findAll({
    where: {
      availableSeats: {
        [Op.gt]: 10
      }
    }
  });

  console.log(buses);
}

// getAvailableBuses();


app.get("/users", async (req, res) => {
  const users = await User.findAll();

  res.json(users);
});

app.post("/buses", async (req, res) => {
  try {
    const bus = await Bus.create(req.body);

    res.status(201).json(bus);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

app.get("/buses/available/:seats", async (req, res) => {
  const seats = parseInt(req.params.seats);

  const buses = await Bus.findAll({
    where: {
      availableSeats: {
        [Op.gt]: seats
      }
    }
  });

  res.json(buses);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});