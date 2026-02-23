export type EnvironmentName = "local" | "qa" | "st" | "pr";

export type Environment = {
  name: EnvironmentName;
  apiBaseUrl: string;
  apiKey?: string;
};
