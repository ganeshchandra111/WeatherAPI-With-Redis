
# WeatherApp

A simple Node.js Express application that fetches weather data from the OpenWeatherMap API and caches responses using Redis.

## Features
- Fetch current weather by city name
- Cache weather responses in Redis for 10 minutes
- Reduces repeated API calls

## Tech Stack
- Node.js
- Express
- Redis
- OpenWeatherMap API
- dotenv

## Requirements
- Node.js v18+ (for built-in `fetch`)
- Redis running locally on port 6379
- OpenWeatherMap API key

## Setup

1. Clone the repository
2. Install dependencies
   ```bash
   npm install
    ```

3. Create a `.env` file

   ```env
   key=YOUR_OPENWEATHERMAP_API_KEY
   ```
4. Start Redis

   You can use redis docker image to run the redis locally
   ```bash
   redis-server
   ```
5. Run the app

   ```bash
   node index.js
   ```

## Usage

* Home route

  ```
  GET /
  ```

* Get weather by city

  ```
  GET /weather/:city
  ```

Example:

```
http://localhost:3000/weather/london
```

## Notes

* Cached data expires after 600 seconds
* Redis keys are stored using the city name


https://roadmap.sh/projects/weather-api-wrapper-service