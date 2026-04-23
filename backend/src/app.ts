import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { prisma } from './lib/prisma.js';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
  // USER EKLE
app.post('/users', async (req, res) => {
  try {
    const { name, email, passwordHash } = req.body;

    if (!name || !email || !passwordHash) {
      return res.status(400).json({
        message: 'name, email ve passwordHash zorunlu',
      });
    }

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });

    return res.status(201).json(newUser);
  } catch (error) {
    console.error('User oluşturma hatası:', error);
    return res.status(500).json({
      message: 'Kullanıcı oluşturulamadı',
    });
  }
});
});