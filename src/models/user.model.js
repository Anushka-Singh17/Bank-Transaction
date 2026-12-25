const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required !"],
    trim: true,
    lowercase: true,
    match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/],
    unique: [true, "Email is already exists"],
  },
  name: {
    type: String,
    require: [true, "Name is required for creating an account"],
  },
  password: {
    type: String,
    required: [true, "Password is required an account"],
    minLength: [6, "password should contain more then 6 characters"],
    select: false,
  }, 
},
   {
    timestamp: true
   }
)
userSchema.pre("save" , async function(next){

})
