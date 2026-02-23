import type { Environment, EnvironmentName } from "./types";
import { environmentLocal } from "./environment.local";
import { environmentQa } from "./environment.qa";
import { environmentSt } from "./environment.st";
import { environmentPr } from "./environment.pr";

const environments: Record<EnvironmentName, Environment> = {
  local: environmentLocal,
  qa: environmentQa,
  st: environmentSt,
  pr: environmentPr
};

const currentEnv = (
  process.env.APP_ENV ||
  process.env.NODE_ENV ||
  "local"
).toLowerCase() as EnvironmentName;

export const environment: Environment =
  environments[currentEnv] || environmentLocal;

export const API_BASE_URL = environment.apiBaseUrl;
