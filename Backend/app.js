import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { sequelize } from './config/Database.js';
import './models/index.js';
import authRoutes from './routes/authRoutes.js';
import reportRoutes from './routes/reportRoutes.js';


const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.use('/api/auth' , authRoutes);
app.use("/uploads", express.static("uploads"));
app.use('/api/reports' , reportRoutes);


sequelize.sync({alter: true})
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error: ' + err));

app.get('/', (req, res) => {
  res.send('Welcome to CityWatch Backend!');
});

app.listen(PORT , ()=>{
    console.log(`Server is running on port ${PORT}`);
})
