import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(

  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    logging: false, 
  }
  
);
export default sequelize;


