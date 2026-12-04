# Stage 10: AI log
## Tools
- <Claude Pro>
## Conversations
- <https://claude.ai/share/4f8add84-45ca-4800-9928-add7a9e15898> (<Guide, without generated code, for the parts of stage 10 that differ from the lab guide>)
## Key requests
### 1. <Merging my old database schema with the lab schema>
- Asked: <Explain how to keep my ~20 tables from the earlier stages in database/schema.sql next to users, categories and supplements, how to merge the old Users table into users, why every UserID must become INT UNSIGNED, and how to drop UsersAccounts and link AccountLOG to users.>
- Got: <The order of the schema (drop block with FOREIGN_KEY_CHECKS, parents, children), why Users and users would be two tables in the Linux container, why a foreign key needs the same integer type, and the columns of supplements and categories.>
- Changed or rejected: <I kept the seed data (demo user, categories, supplements) inside schema.sql, as in the lab guide, instead of a separate 02-seed file. The guide listed some tables with UserID that actually link to DailyLog or Recovery; only DailyLog, Injuries, Calories and AccountLOG needed the change.>
### 2. <External data as generated SQL files>
- Asked: <Guide me to replace my Python import scripts with one script that writes seed-food.sql and seed-exercises.sql, mounted after the schema, and explain escaping and the column lengths.>
- Got: <Why the files run again after docker compose down -v, the order of the prefixes, the rule to double backslashes before quotes, and why strict mode turns cut names into errors.>
- Changed or rejected: <I imported only what the old scripts imported (food names, exercise names and gif paths) and took the muscle groups from my old seed list. I used smaller batches and no transaction, and I measured the longest names once and widened the columns instead of adding a check to the script.>
### 3. <Backend differences>
- Asked: <Explain my extra validation rules (role, brand, startDate), dateStrings for DATE, and why my password with # gave Access denied.>
- Got: <How DATE turns into a shifted JavaScript date without dateStrings, the difference between how Docker Compose and dotenv read #, and a whitelist for PATCH.>
- Changed or rejected: <I put only backend/.env in quotes. I did not add the check for impossible dates. Unknown keys in PATCH are ignored by my validation, as in the lab guide, instead of returning 400.>
### 4. <Reusing the form for editing>
- Asked: <How to keep the add form on one row and show role, brand, start date and Taken today only in edit mode, with values that can be null.>
- Got: <One prop for both modes, turning null into empty values for the inputs and back on submit, a visible error on the light background, and the category label next to the meal label.>
- Changed or rejected: <I used a boolean showDetails prop with submitLabel and resetAfterSave, like the lab guide, instead of a mode string. I kept the app's error style and show "No category" instead of a dash.>

## What I learned / what did not work
<I learned how a foreign key depends on matching column types, why initialization scripts run only on an empty volume, and why queries with ? protect against SQL injection. What did not work at first: Docker Desktop was not running, my editor saved an old version of schema.sql over the new one, and dotenv cut my password at the # sign, which gave Access denied until I put it in quotes.>