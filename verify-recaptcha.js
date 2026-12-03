exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ success: false })
    };
  }

  try {
    const { token } = JSON.parse(event.body || "{}");

    if (!token) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false })
      };
    }

    const secret = process.env.RECAPTCHA_SECRET_KEY;

    if (!secret) {
      return {
        statusCode: 500,
        body: JSON.stringify({ success: false })
      };
    }

    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          secret,
          response: token
        })
      }
    );

    const result = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: result.success === true
      })
    };

  } catch {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false })
    };
  }
};