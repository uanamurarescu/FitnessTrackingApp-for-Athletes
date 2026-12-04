# Stage 9: AI log
## Tools
- <Claude Pro>
## Conversations
- <https://claude.ai/share/0b964c4c-e0a3-4c27-9c91-fc7b2dcf5aa1> (<Guide, without generated code, for replacing json-server with my own Express backend for /supplements>)
## Key requests
### 1. <Backend structure and app.js>
- Asked: <Guide me, without code, to build the backend folder (package.json with type module, .gitignore, .env.example, server.js, app.js) and explain the order of the middleware in app.js and why the error handler needs four parameters.>
- Got: <A work order from outside to inside, with a check after each step; the role of cors, express.json, /health, the router, the 404 route and the error handler; why Express recognizes the error handler by the number of parameters; a note that Node does not read .env by itself.>
- Changed or rejected: <I kept default values in the code for PORT and CORS_ORIGIN instead of adding --env-file or dotenv. I did not add a separate check for invalid JSON, because my error handler already uses err.status, so it answers with 400.>
### 2. <Server side validation>
- Asked: <Explain how to write validateSupplement and parseId with the same rules as my form: name up to 60 characters, dose with my regex, mealLog from constants.js, taken boolean, optional role, brand and startDate, and a partial mode for PATCH.>
- Got: <A table with the checks for each field, the whitelist idea (only validated fields go into the result), and a stricter parseId with a regex.>
- Changed or rejected: <I named the result keys erori and date, as in the lab guide. I kept parseId with Number and Number.isInteger, as in the lab. I did not add empty default values for role, brand and startDate, because the detail page already shows a dash when they are missing.>
### 3. <Routes, api.js and removing json-server>
- Asked: <Guide me through the five routes with findIndex, the change in api.js that reads body.error, and what I delete from the frontend.>
- Got: <The steps for each route with the expected HTTP codes, why the route must return after findIndex sends an error, the body.error change, and why npm install is needed after editing package.json.>
- Changed or rejected: <I did not need the 204 fix in api.js, because request already returned null for 204 since stage 7. The warnings about string ids and PUT did not apply to my project.>

## What I learned / what did not work
<I understood why the order of the middleware matters in Express, why validation must also exist on the server and not only in the form, and what CORS is: the browser blocks a different port unless the server allows it. What did not fit was part of the general advice about json-server 1.x, because my project used version 0.17 with numeric ids.>