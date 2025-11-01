# MyTowingVan - Towing Service Application

A mobile-responsive web application that connects car owners with towing services based on category and location.

## Features

- **User Authentication**: Secure login and registration system
- **Towing Request System**: Request a tow based on vehicle category and location
- **Real-time Updates**: Get real-time updates on traffic and estimated arrival times
- **Reviews & Ratings**: Read and leave reviews for towing services
- **Media Upload**: Upload photos or videos of your vehicle before the tow truck arrives
- **In-app Messaging**: Communicate directly with the towing service team
- **Scheduling**: Option to schedule a tow in advance
- **Emergency Support**: Built-in customer support system for emergencies

## Tech Stack

### Frontend
- React.js
- Material-UI for responsive design
- Socket.io client for real-time communication
- Axios for API requests

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Socket.io for real-time updates
- Multer for file uploads

## Project Structure

```
MyTowingVan/
├── frontend/                # React frontend
│   ├── public/              # Public assets
│   └── src/                 # Source files
│       ├── components/      # Reusable components
│       ├── contexts/        # Context providers
│       ├── pages/           # Page components
│       └── ...
└── backend/                 # Node.js backend
    ├── models/              # Mongoose models
    ├── routes/              # API routes
    ├── uploads/             # Uploaded files
    └── ...
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB

### Installation

1. Clone the repository
```
git clone https://github.com/yourusername/mytowingvan.git
cd mytowingvan
```

2. Install backend dependencies
```
cd backend
npm install
```

3. Install frontend dependencies
```
cd ../frontend
npm install
```

4. Create a .env file in the backend directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mytowingvan
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000
```

5. Start the backend server
```
cd backend
npm run dev
```

6. Start the frontend development server
```
cd frontend
npm start
```

7. Open your browser and navigate to http://localhost:3000

## Future Enhancements

- Payment integration
- Driver mobile app
- Advanced analytics dashboard
- Push notifications
- Route optimization