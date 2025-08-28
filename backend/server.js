const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://0.0.0.0:27017/talentcontent', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const userRoutes = require('./routes/user');
const profileRoutes = require('./routes/profile');

app.use('/user', userRoutes);
app.use('/profile', profileRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
