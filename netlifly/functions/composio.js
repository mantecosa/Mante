const AUTH_CONFIGS = {
  gmail: "ac_uqCCpBcv25m7",
  outlook: "ac_UrmpokHR_rBT",
};

export const handler = async (event) => {
  const headers = { "Content-Type": "application/json" };

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const { action, provider = "gmail", userId, callbackUrl, maxResults = 15 } = body;
    const apiKey = process.env.COMPOSIO_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: "Falta COMPOSIO_API_KEY en Netlify" }),
      };
    }

    // 1. Iniciar conexión OAuth (Gmail o Outlook)
    if (action === "connect") {
      const authConfigId = AUTH_CONFIGS[provider] || AUTH_CONFIGS.gmail;

      const res = await fetch("https://backend.composio.dev/api/v3/connected_accounts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify({
          auth_config: { id: authConfigId },
          connection: {
            user_id: userId,
            callback_url: callbackUrl,
          },
        }),
      });

      const data = await res.json();
      return { statusCode: res.status, headers, body: JSON.stringify(data) };
    }

    // 2. Verificar si el usuario ya completó la autorización (status === 'ACTIVE')
    if (action === "status") {
      const res = await fetch(
        `https://backend.composio.dev/api/v3/connected_accounts?user_ids=${encodeURIComponent(userId)}`,
        { headers: { "x-api-key": apiKey } }
      );

      const data = await res.json();
      return { statusCode: res.status, headers, body: JSON.stringify(data) };
    }

    // 3. Leer bandeja de entrada (Gmail o Outlook)
    if (action === "fetch_emails") {
      const toolSlug =
        provider === "outlook" ? "OUTLOOK_LIST_MESSAGES" : "GMAIL_FETCH_EMAILS";
      const toolArgs =
        provider === "outlook"
          ? { top: maxResults }
          : { max_results: maxResults, label_ids: ["INBOX"] };

      const res = await fetch(
        `https://backend.composio.dev/api/v3/tools/execute/${toolSlug}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
          },
          body: JSON.stringify({
            user_id: userId,
            arguments: toolArgs,
          }),
        }
      );

      const data = await res.json();
      return { statusCode: res.status, headers, body: JSON.stringify(data) };
    }

    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Acción inválida" }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
