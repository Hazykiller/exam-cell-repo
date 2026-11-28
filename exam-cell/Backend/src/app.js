require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const testRoutes = require('./routes/test.routes');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Exam Cell API is running', version: '1.0.0' });
});

app.use('/api/tests', testRoutes);

//student routes
const studentRoutes = require("./routes/student.routes");
app.use("/api/students", studentRoutes);


app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!', error: process.env.NODE_ENV === 'development' ? err.message : undefined });
});

if (require.main === module) {
  app.listen(port, process.env.HOST || "127.0.0.1", () => {
    console.log("Exam Cell API listening on port " + port);
  });
}
module.exports = app;

BigInt.prototype.toJSON = function () {
  return this.toString();
};
