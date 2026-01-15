import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { sequelize } from './config/Database.js';
import authRoutes from './routes/authRoutes.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use('/api/auth' , authRoutes)
app.use(cors());
app.use(express.json());

sequelize.sync()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error: ' + err));

app.get('/', (req, res) => {
  res.send('Welcome to CityWatch Backend!');
});



app.listen(PORT , ()=>{
    console.log(`Server is running on port ${PORT}`);
})
