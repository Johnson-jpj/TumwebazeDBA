const express = require('express');
require('dotenv').config();

const authRoutes = require('./authRoutes');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
/*{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIiwiZGVwYXJ0bWVudCI6IkZpbmFuY2UiLCJpYXQiOjE3NjkwMDU3MTQsImV4cCI6MTc2OTAwOTMxNH0.3xfQpyKyvRBZDZjM_mKi3L9VJeE1U8MO34iaifTTFgY"
}*/