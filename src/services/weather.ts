import axios from "axios";
import { getCacheJSON, setCacheJSON } from "../utils/cache";

const baseUrl = "http://api.weatherapi.com/v1";
const apiKey = process.env.WEATHER_API_KEY;

export const getWeatherByCity = async (city: string) => {
  const key = `weather:city:${city.toLowerCase()}`;

  const cached = await getCacheJSON(key);
  if (cached) {
    console.log("⚡ Cache HIT:", key);
    return cached;
  }
  console.log("🌐 Cache MISS:", key);

  if (!apiKey) {
    throw new Error("WEATHER_API_KEY is not defined");
  }

  const response = await axios.get(
    `${baseUrl}/current.json?key=${apiKey}&q=${city}`,
  );

  await setCacheJSON(key, response.data);

  return response.data;
};
