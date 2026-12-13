
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Allow the GitHub Pages dashboard to call this backend.
app.use((req, res, next) => {
  const allowedOrigin = process.env.ALLOWED_ORIGIN;

  if (allowedOrigin && req.headers.origin === allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, X-Dashboard-Password, Authorization"
  );
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    service: "Scuba Rowing Performance Center"
  });
});

// Protect personal workout data with the dashboard password.
function requireDashboardPassword(req, res, next) {
  const password = process.env.DASHBOARD_PASSWORD;

  if (!password) {
    return res.status(503).json({
      error: "Dashboard password is not configured."
    });
  }

  let supplied = req.get("X-Dashboard-Password");

  // Also support browser Basic Authentication.
  const auth = req.get("Authorization");
  if (!supplied && auth && auth.startsWith("Basic ")) {
    try {
      const decoded = Buffer.from(auth.slice(6), "base64").toString();
      supplied = decoded.slice(decoded.indexOf(":") + 1);
    } catch {
      supplied = "";
    }
  }

  if (supplied !== password) {
    res.setHeader("WWW-Authenticate", 'Basic realm="Scuba Rowing"');
    return res.status(401).json({
      error: "Dashboard password required."
    });
  }

  next();
}

// Retrieve Concept2 rowing workouts.
app.get(
  "/api/concept2",
  requireDashboardPassword,
  async (req, res) => {
    const token = process.env.CONCEPT2_TOKEN;

    if (!token) {
      return res.status(503).json({
        error: "Concept2 token is not configured."
      });
    }

    try {
      const workouts = [];
      let page = 1;
      let totalPages = 1;

      while (page <= totalPages && page <= 20) {
        const url = new URL(
          "https://log.concept2.com/api/users/me/results"
        );

        url.searchParams.set("type", "rower");
        url.searchParams.set("number", "250");
        url.searchParams.set("page", String(page));

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.c2logbook.v1+json"
          }
        });

        if (!response.ok) {
          console.error("Concept2 API returned status:", response.status);

          return res.status(502).json({
            error: "Concept2 rejected the request.",
            concept2Status: response.status
          });
        }

        const result = await response.json();

        workouts.push(...(result.data || []));

        totalPages =
          result.meta?.pagination?.total_pages || 1;

        page++;
      }

      res.json({
        status: "success",
        count: workouts.length,
        workouts
      });
    } catch (error) {
      console.error("Concept2 connection error:", error.message);

      res.status(502).json({
        error: "Unable to retrieve Concept2 workouts."
      });
    }
  }
);

// Serve dashboard files.
app.use(express.static(__dirname));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Scuba Rowing API running on port ${PORT}`);
});
