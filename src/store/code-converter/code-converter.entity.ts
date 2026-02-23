export interface CodeConverterRequest {
  sourceLanguage: string;
  targetLanguage: string;
  input: string;
}

export interface RuleLog {
  ruleName: string;
  description: string;
  line?: number;
}

export interface TransformResponseModel {
  code: string;
  detail: RuleLog[];
}

export interface CodeConverterState {
  result: TransformResponseModel | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

/* export interface CodeConvertApiResponse {
  status?: number;
  message?: string;
  data?: {
    code?: string;
  };
} */