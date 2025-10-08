const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Bus = require('./models/Bus');
dotenv.config();
mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Seeding DB...');
  await User.deleteMany({});
  await Bus.deleteMany({});
  await User.create({ name: 'Rohan', email: 'rohan@example.com', password: '123456', walletBalance: 2000 });
  await Bus.insertMany([
    { busId: 'BUS123', name: 'Express Travels', from: 'Delhi', to: 'Lucknow', fare: 500 },
    { busId: 'BUS124', name: 'BlueLine', from: 'Delhi', to: 'Agra', fare: 300 },
    { busId: 'BUS125', name: 'SafeRide', from: 'Mumbai', to: 'Pune', fare: 250 }
  ]);
  console.log('Seed done. User: rohan@example.com / 123456');
  process.exit(0);
}).catch(e => { console.error(e); process.exit(1); });
