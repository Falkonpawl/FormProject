import express from 'express';
import cors from 'cors';
import Joi from 'joi';
import { query } from './db';

const app = express();
app.use(cors());
app.use(express.json());

type Message = {
  name: string;
  phone: string;
  message: string;
};

const phoneRegex = /^(\+375|80)\d{9}$/;
const schema = Joi.object<Message>({
  name: Joi.string().min(2).required(),
  phone: Joi.string().pattern(phoneRegex).required(),
  message: Joi.string().min(2).required(),
});

app.post('/api/messages', async (req, res) => {
  const { error, value } = schema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const result = await query(
      'INSERT INTO messages (name, phone, message) VALUES ($1, $2, $3) RETURNING id',
      [value.name, value.phone, value.message]
    );
    res.status(201).json({ id: result.rows[0].id, message: 'Saved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server running on port ${port}`));