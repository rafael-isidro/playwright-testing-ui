import { ENV } from "@config/env";
import type { SauceUser } from "@models/index";

export const USERS: Record<
  "standard" | "locked" | "problem" | "invalid",
  SauceUser
> = {
  standard: { username: ENV.SAUCE_STANDARD_USER, password: ENV.SAUCE_PASSWORD },
  locked: { username: ENV.SAUCE_LOCKED_USER, password: ENV.SAUCE_PASSWORD },
  problem: { username: ENV.SAUCE_PROBLEM_USER, password: ENV.SAUCE_PASSWORD },
  invalid: { username: "invalid_user", password: "wrong_password" },
};
