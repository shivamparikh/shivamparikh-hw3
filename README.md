Shivam Parikh
Github username: shivamparikh
Netlify URL: https://hbs-event-auction.netlify.app/
PRD Link: https://docs.google.com/document/d/1FOAWWKTx--sKfgV8190m0qH5ehfnhtPBDyBdPqXkLLY/edit?usp=sharing


# Dutch Auction Marketplace Prototype

A prototype for a modified Dutch auction website built with VITE and JavaScript. This application allows users to view events, submit bids and asks, and track market data in real-time.

## Features

- **Event Listings**: View all available events with basic information on the homepage
- **Individual Event Pages**: Click on any event to navigate to its dedicated page (e.g., #event/1)
- **Bid-Ask Tables**: Each event page displays a structured table showing bids and asks with price, user, and timestamp
- **Market Data**: Real-time calculation of best bid, best ask, spread, current price, and trading volume
- **Bid Submission**: Submit bids with a specified price via modal
- **Ask Submission**: Submit asks with a price, PDF upload, and terms agreement via modal
- **Navigation**: Hash-based routing with browser back/forward button support
- **Mock Data**: Uses JSON files to simulate a database with events, users, bids, and asks
- **Blue Theme**: Dark blue backgrounds, neon blue text, and muted light blue subtexts

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Open your browser and navigate to the provided local URL

## Project Structure

- `src/main.js`: Main application logic and component rendering
- `src/style.css`: Styling with blue theme
- `public/events.json`: Mock data for events
- `public/users.json`: Mock data for users

## Mock Data

- **Users**: 15 mock users with generated emails ending in `@mba2026.hbs.edu`
- **Events**: 4 events with varying demand and supply levels, random dates in September 2025
- **Bids/Asks**: Pre-populated with mock submissions that update dynamically

## Usage

1. View the list of events on the homepage (URL: #eventList)
2. Click on any event card to navigate to its dedicated page (e.g., #event/1)
3. View the structured bid-ask tables with price, user, and timestamp information
4. Use the "Submit Bid" button to open a modal and enter a bid price
5. Use the "Submit Ask" button to open a modal, enter an ask price, select a PDF file, and agree to terms
6. Use the "Back to Events" button or browser back button to return to the event list
7. New bids and asks update the market data and tables in real-time
