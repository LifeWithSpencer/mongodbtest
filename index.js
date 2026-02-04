const express = require('express');
const app = express()
require('dotenv').config()
const mongoose = require('mongoose')

const port = process.env.PORT 
const MONGO_URI = process.env.URI 
const { Schema, model } = mongoose

const studentSchema = new Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    age: {type: Number, required: true},
    course: {type: String, required: true},
    gender: {type: String, required: true},
    isGraduate: {type: Boolean, required: true}
})

const studentModel = model('SQI_STUDENT', studentSchema)
app.get("/testmongodb", (req,res) => {
    const big = new studentModel({
        name: 'Spencer',
        email: 'spencerjh@gmail.com',
        age: 24,
        course: 'Cybersecurity',
        gender: 'male',
        isGraduate: true
    })
    big.save().then(()=>{
        console.log("Student saved");
        
    })
    .catch((err)=>{
        console.log("Error savind student", err);
        
    })
})

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('DB is connected');
    })
    .catch((err) => {
        console.log('DB failed to connect', err);
    })

app.listen(port, () => {
    console.log(`Lift off! Server started at ${port}`);
})