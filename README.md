AccessPath – Navigate Without Barriers

AccessPath is a web-based accessibility-focused navigation platform designed to make everyday journeys more inclusive and convenient. It allows users to explore alternative walking routes based on their individual accessibility preferences.

Features

- Automatic current location detection.
- Destination search.
- Multiple alternative walking routes.
- Customizable accessibility preferences.
- Route comparison based on distance, estimated time, and accessibility information.
- Interactive map with route visualization.
- GPS-based location tracking during navigation.
- User authentication with Login and Signup.
- Free trial access for guest users.

Tech Stack

Frontend: React.js, React-Bootstrap, CSS, React Leaflet, Leaflet.

Backend: Node.js, Express.js, MongoDB, Mongoose.

Authentication: JWT and bcryptjs.

APIs: OpenRouteService, OpenStreetMap, Nominatim, Overpass API.

Installation and Setup

1. Clone the Repository

git clone https://github.com/AayushiVarshney/Access_Path.git
cd AccessPath

2. Backend Setup

cd backend
npm install

Create a ".env" file inside the backend directory and configure the following variables:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ORS_API_KEY=your_openrouteservice_api_key

Start the backend server:

npm start

3. Frontend Setup

Open a new terminal:

cd frontend
npm install
npm start

If using Vite, run "npm run dev" instead.

Environment Variables

Variable| Description
MONGO_URI| MongoDB database connection
JWT_SECRET| Secret key for JWT authentication
ORS_API_KEY| OpenRouteService API key

Future Improvements

- More comprehensive accessibility data.
- User-based reporting of accessibility barriers.
- Improved navigation instructions.
- Expansion of accessibility information to more locations.
- Community-driven accessibility updates.


AccessPath – Because Every Journey Matters.
