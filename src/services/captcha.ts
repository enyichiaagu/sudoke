interface ValidationResponse {
  success: boolean;
  "error-codes": string[];
}

async function validateTurnstile(
  token: string,
  remoteip: string,
): Promise<ValidationResponse> {
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          secret: import.meta.env.CAPTCHA_SECRET_KEY,
          response: token,
          remoteip,
        }),
      },
    );

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Turnstile validation error:", error);
    return { success: false, "error-codes": ["internal-error"] };
  }
}

export { validateTurnstile };
