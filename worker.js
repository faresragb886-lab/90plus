
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS")
      return new Response(null, { headers: cors });

    const url = new URL(request.url);
    const path = url.pathname.replace("/api/", "");

    if (!["fixtures", "standings", "leagues"].includes(path))
      return new Response(
        JSON.stringify({error: "Invalid endpoint"}),
        {status: 404, headers: cors}
      );

    if (!env.API_FOOTBALL_KEY)
      return new Response(
        JSON.stringify({error: "API key missing"}),
        {status: 500, headers: cors}
      );

    const target = new URL(
      "https://v3.football.api-sports.io/" + path
    );

    url.searchParams.forEach((v,k) =>
      target.searchParams.set(k,v)
    );

    const result = await fetch(target, {
      headers: {
        "x-apisports-key": env.API_FOOTBALL_KEY
      }
    });

    return new Response(await result.text(), {
      status: result.status,
      headers: cors
    });
  }
};
