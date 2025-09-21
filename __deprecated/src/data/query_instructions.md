# Queries in neo4j

- The db only have one type of nodes "Word", any other typing should exist only in the app.
- You may use APOC when needed
- Everywhere in the query use merge operations instead of create
- Add to the properties instead of rewrite to avoid removing old data
- In terms of lists they are meant for unique values (set)
- a same relationship between same parties must not duplicate.
