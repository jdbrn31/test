/*const express = require("express");
const session = require("express-session");

const app = express();

// ======================
// SESSION (cookie-based)
// ======================
app.use(
  session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true, // protects session cookie
    },
  })
);

// ======================
// GITHUB CONFIG
// ======================
const githubClientID = "Ov23li1NybNoYhLyFtaO";
const githubClientSecret = "577d755ce6f74b994995791d81b20f1697c53649";

const authorizeURL = "https://github.com/login/oauth/authorize";
const tokenURL = "https://github.com/login/oauth/access_token";
const apiURLBase = "https://api.github.com/";

const baseURL = "http://localhost:3000";

// ======================
// API REQUEST (PHP cURL equivalent)
// ======================
async function apiRequest(url, req, post = null) {
  const headers = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "node-app",
  };

  // attach token from session (same as $_SESSION['access_token'])
  if (req.session.access_token) {
    headers.Authorization = `Bearer ${req.session.access_token}`;
  }

  const options = {
    method: post ? "POST" : "GET",
    headers,
  };

  if (post) {
    options.body = new URLSearchParams(post);
  }

  const response = await fetch(url, options);
  return await response.json();
}

// ======================
// LOGIN / LOGGED-IN VIEW (PHP $_GET['action'] equivalent)
// ======================
app.get("/", (req, res) => {
  const action = req.query.action;

  // If no action → show logged-in/logged-out view
  if (!action) {
    if (req.session.access_token) {
      res.send(`
        <h3>Logged In</h3>
        <p><a href="/?action=repos">View Repos</a></p>
        <p><a href="/?action=logout">Log Out</a></p>
      `);
    } else {
      res.send(`
        <h3>Not logged in</h3>
        <p><a href="/?action=login">Log In</a></p>
      `);
    }
    return;
  }

  // ======================
  // LOGIN REDIRECT
  // ======================
  if (action === "login") {
    const redirect = `${baseURL}/callback`;

    const url =
      `${authorizeURL}?` +
      new URLSearchParams({
        client_id: githubClientID,
        redirect_uri: redirect,
        scope: "repo user",
      });

    return res.redirect(url);
  }

  // ======================
  // LOGOUT
  // ======================
  if (action === "logout") {
    req.session.destroy(() => {
      res.redirect("/");
    });
    return;
  }

  // ======================
  // VIEW REPOS (example action=repos)
  // ======================
  if (action === "repos") {
    if (!req.session.access_token) {
      return res.redirect("/");
    }

    apiRequest(apiURLBase + "user/repos", req).then((data) => {
      res.json(data);
    });
  }
});

// ======================
// OAUTH CALLBACK
// ======================
app.get("/callback", async (req, res) => {
  const code = req.query.code;

  const response = await fetch(tokenURL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      client_id: githubClientID,
      client_secret: githubClientSecret,
      code,
    }),
  });

  const data = await response.json();

  // same as $_SESSION['access_token']
  req.session.access_token = data.access_token;

  res.redirect("/");
});

// ======================
app.listen(3000, () => {
  console.log("http://localhost:3000");
});*/