import imagekit from "../configs/imageKit.js";
import User from "../models/User.js";
import Car from "../models/Car.js";
import fs from 'fs';
import Booking from "../models/Booking.js";

//Api to change user role to owner
export const changeRoleToOwner = async (req, res) => {
    try {
        const {_id} = req.user;
        await User.findByIdAndUpdate(_id, {role: 'owner'});
        res.json({success: true, message: "Now you can List Cars."});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }

}

// // Api to List Cars
// export const addCar = async (req, res) => {
//     try {
//       const { _id } = req.user;
//       let Car = JSON.parse(req.body.carData);
//       const imageFile = req.file;
      
//       //upload image to ImageKit
//       const fileBuffer =  fs.readFileSync(imageFile.path);
//         const response = await imagekit.upload({
//         file: fileBuffer,
//         fileName: imageFile.originalname,
//         folder: '/cars'
//       })

//       // optimize through ImageKit URL transformation
//     var optimizeImageUrl = imagekit.url({
//     path : response.filePath,
//     transformation : [
//         {width: '1280'}, // resize to 1280px width
//         {quality: 'auto'},// auto compression
//         {format: 'webp'}  // convert to webp format
//     ]
        
   
// });

// const image = optimizeImageUrl;
// await Car.create({...Car, owner: _id, image});
// res.json({success: true, message: "Car added successfully."});


//     } catch (error) {
//         console.log(error.message);
//         res.json({success: false, message: error.message});
//     }

// }

export const addCar = async (req, res) => {
  try {
    const { _id } = req.user;
    const carData = JSON.parse(req.body.carData); // ✅ Don't use `Car` here
    const imageFile = req.file;

    // Upload image to ImageKit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: '/cars',
    });

    // Optimize image
    const optimizeImageUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        { width: '1280' },
        { quality: 'auto' },
        { format: 'webp' },
      ],
    });

    const image = optimizeImageUrl;

    // ✅ Now use the correct Car model
    await Car.create({ ...carData, owner: _id, image });

    res.json({ success: true, message: 'Car added successfully.' });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};


// Api to get all cars of owner
export const getOwnerCars = async (req, res) => {
    try {
        const {_id} = req.user;
        const cars = await Car.find({owner: _id})
        res.json({success: true, cars});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

//Api to Toggle Car Availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const {_Id} = req.user;
        const {carId} = req.body;
        const car = await Car.findById(carId);

        // Check if the car belongs to the owner
        if (car.owner.toString() !== _Id.toString) {
            return res.json({success: false, message: "You are not authorized to update this car."});
        }
        car.isAvaliable = !car.isAvaliable; 
        await car.save();
        res.json({success: true, message: "Car availability updated successfully."});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}


// Api to delete car

export const deleteCar = async (req, res) => {
    try {
        const {_id} = req.user;
        const {carId} = req.body;
        const car = await Car.findById(carId);

        // Check if the car belongs to the owner
        if (car.owner.toString() !== _id.toString) {
            return res.json({success: false, message: "You are not authorized to update this car."});
        }
        car.owner = null; // Remove owner reference
        car.isAvaliable = false; // Set availability to false
        await car.save();

        res.json({success: true, message: "Car Removed."});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

// Api to get Dashboard Data

export const getDashboardData = async (req, res) => {
    try {
        const {_id, role} = req.user;

        if (role !== 'owner') {
            return res.json({success: false, message: "You are not authorized to access this data."});
        }
        const cars = await Car.find({owner: _id});
        const bookings = await Booking.find({owner: _id}).populate('car').sort({createdAt: -1});

        const pendingBookings = await Booking.find({owner: _id, status: 'pending'});
        const completedBookings = await Booking.find({owner: _id, status: 'confirmed'});


        // Calculate total earnings
        const monthlyRevenue = bookings.slice().filter(booking => booking.
            status === 'confirmed').reduce((acc, booking) => acc + booking.
            price, 0);

            const dashboardData = {
            totalCars: cars.length,
            totalBookings: bookings.length,
            pendingBookings: pendingBookings.length,
            completedBookings: completedBookings.length,
            recentBookings: bookings.slice(0, 5),
            monthlyRevenue
            }
        res.json({success: true, dashboardData});
    } catch (error) {
       console.log(error.message);
        res.json({success: false, message: error.message});
    }
}


// API to update usssr profile

export const updateUserImage = async (req, res) => {
    try {
       const {_id} = req.user; 
         const imageFile = req.file;

        //upload image to ImageKit
        const fileBuffer =  fs.readFileSync(imageFile.path);
        const response = await imagekit.upload({
        file: fileBuffer,
        fileName: imageFile.originalname,
        folder: '/users'
        });
        // optimize through ImageKit URL transformation
        var optimizeImageUrl = imagekit.url({
        path : response.filePath,
        transformation : [
            {width: '400'}, // resize to 1280px width
            {quality: 'auto'},// auto compression
            {format: 'webp'}  // convert to webp format
        ]
        });
        const image = optimizeImageUrl;

        await User.findByIdAndUpdate(_id, {image});
        res.json({success: true, message: "Profile image updated successfully."});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}