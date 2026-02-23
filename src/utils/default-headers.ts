import { v4 as uuidv4 } from "uuid";

export interface DefaultHeadersOptions {
  includeClientIp?: boolean;
}

const fetchClientIp = async (): Promise<string> => {
  try {
    const response = await fetch("https://api.ipify.org?format=json", {
      method: "GET"
    });
    if (!response.ok) {
      return "unknown";
    }
    const data = (await response.json()) as { ip?: string };
    return data.ip ?? "unknown";
  } catch {
    return "unknown";
  }
};

export const createDefaultHeaders = async (
  options: DefaultHeadersOptions = {}
): Promise<Record<string, string>> => {
  const { includeClientIp = true } = options;
  const apiKey = process.env.API_KEY;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "x-api-key": apiKey ?? "",
    "X-RqUID": uuidv4()
  };

  if (includeClientIp) {
    headers["X-IPAddr"] = await fetchClientIp();
  }

  return headers;
};
