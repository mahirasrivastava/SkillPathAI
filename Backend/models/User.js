import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name:
        {
            type: String ,
            required: true , 
            trim: true,

        },

        email:
        {
            type: String , 
            unique: true , 
            required: true , 
            lowercase: true , 
        },

        password:
        {
            type: String , 
            required: true , 
            minlength: 6 , 
        },

        goal:
        {
            type: String , 
            default: "" , 
        },

        skillLevel:
        {
            type: String , 
            enum: ["Beginner" , "Intermediate" , "Advanced"] ,
            default: "Beginner"  ,
        },

        progress: 
        {
            type: Number , 
            default : 0 ,
        },

        
        streak:
        {
            type: Number , 
            default : 0 ,
        },

    completedTopics: 
    {
      type: [String],
      default: [],
    },
},  

    {
        timestamps: true , 
    }
);

const User = mongoose.model("User" , userSchema);

export default User;

        

    


