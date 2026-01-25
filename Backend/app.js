import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { sequelize } from './config/Database.js';
import './models/index.js';
import authRoutes from './routes/authRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import swaggerDefinition from './config/swagger.js';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';


const app = express();
const PORT = process.env.PORT || 5000;

const options = {
  swaggerDefinition,
  apis: ['./routes/*.js'],
};
const swaggerSpec = swaggerJSDoc(options);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads/reports', express.static('uploads/reports'));
app.use('/api/auth' , authRoutes);
app.use('/api/reports' , reportRoutes);
app.use('/api/comments' , commentRoutes);

sequelize.sync({alter: true})
  .then(() => {
    console.log('Database connected...');
  })
  .catch(err => console.log('Error: ' + err));

app.get('/', (req, res) => {
  res.send('Welcome to CityWatch Backend!');
});

app.listen(PORT , ()=>{
    console.log(`Server is running on port ${PORT}`);
})
