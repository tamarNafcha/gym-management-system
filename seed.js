require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db/config");

const User = require("./models/userModel");
const Class = require("./models/classModel"); // שמרתי בשם ClassModel כדי לא להסתבך עם המילה class

const seed = async () => {
  try {
    await connectDB();
    console.log("Connected to DB for seeding...");

    // ניקוי נתונים קודמים (כדי שלא יצטברו כפילויות)
    await Class.deleteMany({});
    await User.deleteMany({ role: "trainer" });

    // יצירת מאמנים
    const trainers = await User.insertMany([
      {
        fullName: "Dana Levi",
        email: "dana.trainer@gym.com",
        password: "123456",
        role: "trainer",
      },
      {
        fullName: "Noam Cohen",
        email: "noam.trainer@gym.com",
        password: "123456",
        role: "trainer",
      },
      {
        fullName: "Maya Shalev",
        email: "maya.trainer@gym.com",
        password: "123456",
        role: "trainer",
      },
    ]);

    const [dana, noam, maya] = trainers;

    // פונקציה שמייצרת Date לפי יום+שעה
    const makeDate = (daysFromNow, hour, minute = 0) => {
      const d = new Date();
      d.setDate(d.getDate() + daysFromNow);
      d.setHours(hour, minute, 0, 0);
      return d;
    };

    // יצירת שיעורים
    await Class.insertMany([
      {
        title: "Morning Yoga Flow",
        category: "Yoga",
        trainer: dana._id,
        startDateTime: makeDate(0, 8, 0),
        durationMinutes: 60,
        location: "Studio A",
        notes: "Suitable for all levels",
      },
      {
        title: "HIIT Burn",
        category: "HIIT",
        trainer: noam._id,
        startDateTime: makeDate(0, 18, 0),
        durationMinutes: 45,
        location: "Functional Zone",
        notes: "High intensity cardio",
      },
      {
        title: "Spinning Power",
        category: "Cycling",
        trainer: maya._id,
        startDateTime: makeDate(0, 19, 0),
        durationMinutes: 50,
        location: "Spin Room",
        notes: "Bring a towel",
      },
      {
        title: "Pilates Core",
        category: "Pilates",
        trainer: dana._id,
        startDateTime: makeDate(1, 10, 0),
        durationMinutes: 50,
        location: "Studio B",
        notes: "Core focused training",
      },
      {
        title: "Strength Basics",
        category: "Strength",
        trainer: noam._id,
        startDateTime: makeDate(1, 17, 30),
        durationMinutes: 60,
        location: "Weights Hall",
        notes: "Intro to strength training",
      },
      {
        title: "Mobility & Stretch",
        category: "Mobility",
        trainer: maya._id,
        startDateTime: makeDate(2, 9, 0),
        durationMinutes: 40,
        location: "Studio A",
        notes: "Improve flexibility",
      },
      {
        title: "Boxing Fitness",
        category: "Boxing",
        trainer: noam._id,
        startDateTime: makeDate(2, 20, 0),
        durationMinutes: 55,
        location: "Functional Zone",
        notes: "No experience needed",
      },
      {
        title: "Power Pilates",
        category: "Pilates",
        trainer: dana._id,
        startDateTime: makeDate(3, 18, 30),
        durationMinutes: 50,
        location: "Studio B",
        notes: "Intermediate level",
      },
      {
        title: "Cycle Endurance",
        category: "Cycling",
        trainer: maya._id,
        startDateTime: makeDate(4, 7, 30),
        durationMinutes: 60,
        location: "Spin Room",
        notes: "Endurance ride",
      },
      {
        title: "Evening Yoga Relax",
        category: "Yoga",
        trainer: dana._id,
        startDateTime: makeDate(4, 20, 0),
        durationMinutes: 60,
        location: "Studio A",
        notes: "Relaxing flow",
      },
    ]);

    console.log("🎉 Seed completed: trainers + classes inserted");
  } catch (err) {
    console.error("❌ Seed failed:", err);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 DB connection closed");
  }
};

seed();
