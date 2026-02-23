import type {
  CodeConverterRequest,
  TransformResponseModel
} from "./code-converter.entity";
import { createDefaultHeaders } from "../../utils/default-headers";
import { API_BASE_URL } from "../../env";



const ENDPOINT = `${API_BASE_URL}/kata-senior/V1/transform`;

export const convertCodeApi = async (
  payload: CodeConverterRequest
): Promise<TransformResponseModel> => {
  console.log("Sending API request with payload:", payload);
  const headers = await createDefaultHeaders({
    includeClientIp: true
  });

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({
      sourceLanguage: payload.sourceLanguage.toUpperCase(),
      targetLanguage: payload.targetLanguage,
      code: payload.input
    })
  });

  if (!response.ok) {
    const status = response.status;
    let message: string | undefined;

    try {
      const errJson = await response.json();
      message = errJson?.message;
      console.error("API error response:", errJson);
    } catch (parseErr) {
      const errorText = await response.text();
      message = errorText;
      console.error("API error response:", errorText);
    }

    const err = new Error(
      message || `Error al convertir el código (status ${status})`
    ) as Error & { status?: number };
    err.status = status;
    throw err;
  }

  const data = await response.json(); // as ConvertCodeApiResponse
  console.log("API response:", data);
  return {
    code: data?.data?.code ?? "",
    detail: data?.data?.detail ?? []
  };
};
