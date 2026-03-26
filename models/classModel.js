
const mongoose=require("mongoose");

const classSchema=new mongoose.Schema({
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40, // Yoga / HIIT / Pilates...
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    startDateTime: {
      type: Date,
      required: true,
    },
    durationMinutes: {
      type: Number,
      required: true,
      min: 10,
      max: 180,
    },
    location: {   //כמו באיזה חדר מדובר- אולם משקולות, חדר ספינינג וכו
      type: String,
      trim: true,
      maxlength: 80,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 400,
    },    
});

module.exports= mongoose.model("Class", classSchema);