import { redisClient } from "../config/redis";

export const getCacheJSON = async (key: string) => {
  return await redisClient.json.get(key);
};

export const setCacheJSON = async (
  key: string,
  value: any,
  ttlSeconds = 600,
) => {
  await redisClient.json.set(key, "$", value);
  await redisClient.expire(key, ttlSeconds);
};
