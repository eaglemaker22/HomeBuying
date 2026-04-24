const https = require("https");

exports.handler = async function(event, context) {
  const url = event.queryStringParameters && event.queryStringParameters.url;
  if (!url) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing url parameter" }) };
  }

  const options = {
    hostname: "private-zillow.p.rapidapi.com",
    path: `/byurl?url=${encodeURIComponent(url)}`,
    method: "GET",
    headers: {
      "x-rapidapi-host": "private-zillow.p.rapidapi.com",
      "x-rapidapi-key": process.env.RAPIDAPI_KEY
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => data += chunk);
      res.on("end", () => {
        resolve({
          statusCode: 200,
          headers: { "Access-Control-Allow-Origin": "*" },
          body: data
        });
      });
    });
    req.on("error", (e) => {
      resolve({ statusCode: 500, body: JSON.stringify({ error: e.message }) });
    });
    req.end();
  });
};
