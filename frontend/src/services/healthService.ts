import apiClient from "./apiClient";

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
}

export const checkBackendHealth =
  async (): Promise<HealthResponse> => {
    const response =
      await apiClient.get<HealthResponse>("/health");

    return response.data;
  };