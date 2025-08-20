import cors from 'cors';

export const setupCors = (app: any) => {
  app.use(cors({
    origin: 'http://localhost:3000', // Change this to your frontend URL if different
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  }));
};
