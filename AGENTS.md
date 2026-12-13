# Architecture
- Keep language state and translation lookup in one React provider; translate visible content at render time so navigation preserves the chosen language and project slugs stay stable.
- Use next-themes with semantic CSS variables for light/dark themes; store only visitor display preferences locally, without requiring an account.
