const mongoose = require('mongoose');

main()
    .then( () => {
        console.log("connection succesful")
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}


const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
})

const User = mongoose.model("User", userSchema);

User.findOne({age: {$gt: 20}})
    .then((res) => {
        console.log(res);
        
    })
    .catch((err) =>{

        console.log(err);
        
    })

const user1 = new User({
    name: "Ravi",
    email: "rk@gmail.com",
    age: 22
});

User.updateOne({name: "Ravi"}, {age: 34})
    .then((res) => {
        console.log(res);
        
    })
    .catch((err) =>{
        console.log(err);
        
    })
// 
// const user2 = new User({
    // name: "Shivam",
    // email: "sh@gmail.com",
    // age: 25
// })
// 
user1.save();
// user2
    // .save()
        // .then((res) => {
            // console.log(res);
        // })
        // .catch((err) => {
            // console.log(err);
            // 
        // })


// User.insertMany([
    // {name: "Rahul Kumar",email: "ravi@example.com",age: 22},
    // {  name: "Priya Sharma",  email: "priya@example.com",  age: 25},
    // {  name: "Aman Verma",  email: "aman@example.com",  age: 20}
// ]).then((res) => {
    // console.log(res);
    // 
// })