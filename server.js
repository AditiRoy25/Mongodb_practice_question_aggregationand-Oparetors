const express =
    require('express');

const dotenv =
    require('dotenv');

const connectDB =
    require('./app/config/db');

const errorMiddleware =
    require('./app/middleware/errorMiddleware');


dotenv.config();

connectDB();

const app = express();


// Body Parser
app.use(express.json());


// Routes
app.use(
    '/api',
    require('./app/routes/EmployeeRoutes')
);


// Error Middleware
app.use(
    errorMiddleware
);


const PORT =
    process.env.PORT || 5001;

app.listen(PORT, () => {

    console.log(
        `Server running on ${PORT}`
    );
});



// const express = require('express');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');

// dotenv.config();

// const app = express();

// app.use(express.json());

// connectDB();

// app.use('/api/Employee', require('./routes/EmployeeRoutes'));

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });