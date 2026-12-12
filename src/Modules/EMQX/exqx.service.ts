import { env } from "../../Config/config.service";

class EMQXService {
  constructor() {}
  testEMQXConnection = async () => {
    const baseURL = env.EMQX_API_BASE_URL;

    const credentials = Buffer.from(
      `${env.EMQX_APP_ID}:${env.EMQX_APP_SECRET}`,
    ).toString("base64");

    const response = await fetch(`${baseURL}/clients`, {
      method: "GET",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        `EMQX API Error ${response.status}: ${JSON.stringify(data)}`,
      );
    }

    return data;
  };
}

export default new EMQXService();
