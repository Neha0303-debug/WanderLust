const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");

main()
.then(() => {
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}

const initDB = async () => {
    try {
        await Listing.deleteMany();
        initData.data = initData.data.map((obj) => ({
            ...obj, owner:"6a60adf97b5105689296d9b9"
        }))
        await Listing.insertMany(initData.data);
        console.log("data was initialized");
    }catch(err) {
        console.log(err);
    }   
}

initDB();