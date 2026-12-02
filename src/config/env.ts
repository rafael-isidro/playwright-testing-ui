import * as dotenv from "dotenv";

dotenv.config();

const getEnv = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Variável de ambiente obrigatória não definida: ${key}`);
  }

  return value;
};

export const ENV = {
  UI_BASE_URL: process.env.UI_BASE_URL || "https://www.saucedemo.com",

  SAUCE_STANDARD_USER: getEnv("STANDARD_USER"),
  SAUCE_PASSWORD: getEnv("PASSWORD"),
  SAUCE_LOCKED_USER: getEnv("LOCKEDOUT_USER"),
  SAUCE_PROBLEM_USER: getEnv("PROBLEM_USER"),
};

export const TIMEOUTS = {
  DEFAULT: 20000,
  SHORT: 5000,
  LONG: 50000,
};
