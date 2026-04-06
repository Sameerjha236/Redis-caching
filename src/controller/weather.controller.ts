import { Request, Response } from "express";
import { getWeatherByCity } from "../services/weather";

export const getWeather = async (req: Request, res: Response) => {
  const city = req.query.city as string | undefined;
  if (!city || typeof city !== "string") {
    return res.status(400).json({ error: "Query  param `city` is required" });
  }
  const weather = await getWeatherByCity(city);
  return res.status(200).json(weather);
};
