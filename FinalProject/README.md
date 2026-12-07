# Watchlist Pro

## Description
Watchlist Pro is a simple web app for keeping track of stocks and ETFs you want to watch.
Users can add a company along with its ticker symbol, view their watchlist, edit entries,
and remove them. All data is stored in a Netlify Database (PostgreSQL), so the
watchlist is saved even after the page is refreshed.

## Additional Database Field
I added a 'ticker' column to the existing 'items' table using a new migration, which runs
'ALTER TABLE COLUMN ticker TEXT;'. The original 'title' column stores the company name, and 'ticker' stores the stock symbol (for example, AAPL).

## Features
- Add a stock with a company name and ticker symbol (both fields required)
- Tickers are automatically converted to uppercase
- View all saved stocks, loaded from the database
- Edit both the company name and ticker
- Delete stocks from the watchlist
- Responsive layout for desktop and mobile

## Netlify URL
https://cisw-128-k5lm.netlify.app

## Known Issues
- Editing uses the browser's built-in 'prompt()' boxes instead of a custom form
- Ticker symbols are not checked against real data, so any text is accepted