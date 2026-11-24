# Stage 8: AI log
## Tools
- <Claude Pro>
## Conversations
- <https://claude.ai/chat/62baafbc-21f8-460b-a201-595b64b0c3f4> (<React Router guide for fitness app>)
## Key requests
### 1. <Coming soon pages for the dashboard elements>
- Asked: <A step-by-step guide, without generated code, to make the dashboard elements (measurements, Self Notes, the Food Log chips, the Workout and Recovery buttons) open their own pages with a "coming soon" message, using one route with a parameter and a list of pages in a separate file.>
- Got: <A guide in four steps: the list of pages with small helper functions, the route, the page that shows the 404 page for an unknown name, and turning the buttons into links, with a table of what changes when a button becomes a link. It also included tests and a preview picture.>
- Changed or rejected: <I rejected the preview picture because it did not look like my app. I asked for icons from the font I already use instead of emoji, for the groups from my dashboard instead of new ones, for my page layout (back button, group, big title, then the card) and for my class names. I also added the kcal line as a second link to the Calories page.>

### 2. <More details on the supplement detail page>
- Asked: <A guide, without code, questions or tests, to add three fields to each supplement (role, brand and start date) that only appear on the detail page, not in the list.>
- Got: <How to add the fields in db.json, how to show them on the detail page, how to show a placeholder when a field is missing or empty, and how to format the date without it moving by one day because of the time zone.>
- Changed or rejected: <I asked to use the names already in my project (mealLog, startDate, port 3001), a "–" as placeholder, the label "Started" and the date function directly in the page instead of a new file. I also asked to remove the test section, since I wanted the guide without tests.>

## What I learned / what did not work
<I learned why one route with a parameter is better than writing a route for every page, and that an unknown name has to be handled in the page itself. I also learned the difference between ?? and || for empty text, and why a date written as text can show up one day earlier in another time zone. What did not work at first was the preview picture and the general names in the guides, which did not match my app, so I had to ask for changes to keep the result close to what I already have.>