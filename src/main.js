import './style.css'

class App {
  constructor() {
    this.events = [];
    this.users = [];
    this.selectedEvent = null;
    this.currentRoute = window.location.hash || '#eventList';
    this.init();
    this.setupRouting();
  }

  async init() {
    await this.loadData();
    this.handleRoute();
  }

  setupRouting() {
    window.addEventListener('hashchange', () => {
      this.currentRoute = window.location.hash;
      this.handleRoute();
    });
  }

  handleRoute() {
    const hash = this.currentRoute;
    console.log('Handling route:', hash);
    console.log('Available events:', this.events.map(e => e.id));

    if (hash === '#eventList' || hash === '') {
      console.log('Showing event list');
      this.currentView = 'eventList';
      this.selectedEvent = null;
    } else if (hash.startsWith('#event/')) {
      const eventId = parseInt(hash.split('/')[1]);
      console.log('Looking for event ID:', eventId);
      this.selectedEvent = this.events.find(e => e.id === eventId);
      if (this.selectedEvent) {
        console.log('Found event:', this.selectedEvent.name);
        this.currentView = 'eventDetail';
      } else {
        console.log('Event not found, showing event list');
        this.currentView = 'eventList';
        this.selectedEvent = null;
      }
    } else {
      console.log('Unknown route, showing event list');
      this.currentView = 'eventList';
      this.selectedEvent = null;
    }
    this.render();
  }

  async loadData() {
    try {
      console.log('Loading data from JSON files...');
      const [eventsResponse, usersResponse] = await Promise.all([
        fetch('/events.json'),
        fetch('/users.json')
      ]);
      console.log('Events response status:', eventsResponse.status);
      console.log('Users response status:', usersResponse.status);

      this.events = await eventsResponse.json();
      this.users = await usersResponse.json();

      console.log('Loaded events:', this.events.length);
      console.log('Loaded users:', this.users.length);
      console.log('Events data:', this.events);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  render() {
    const app = document.querySelector('#app');
    if (this.currentView === 'eventList') {
      app.innerHTML = this.renderEventList();
    } else if (this.currentView === 'eventDetail') {
      app.innerHTML = this.renderEventDetail();
    }
  }

  navigateTo(route) {
    console.log('Navigating to:', route);
    window.location.hash = route;
  }

  renderEventList() {
    return `
      <div class="app-container">
        <h1>HBS Event Auction Marketplace</h1>
        <div class="event-list">
          ${this.events.map(event => `
            <div class="event-card" onclick="app.navigateTo('event/${event.id}')">
              <h2>${event.name}</h2>
              <p>Date: ${new Date(event.date).toLocaleDateString()}</p>
              <p>Demand: ${event.demandLevel} | Supply: ${event.supplyLevel}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderEventDetail() {
    if (!this.selectedEvent) return this.renderEventList();
    const bids = this.selectedEvent.bids.sort((a, b) => b.price - a.price);
    const asks = this.selectedEvent.asks.sort((a, b) => a.price - b.price);
    const bestBid = bids[0] ? bids[0].price : 'N/A';
    const bestAsk = asks[0] ? asks[0].price : 'N/A';
    const spread = bestBid !== 'N/A' && bestAsk !== 'N/A' ? bestAsk - bestBid : 'N/A';
    const currentPrice = spread !== 'N/A' ? ((bestBid + bestAsk) / 2).toFixed(2) : 'N/A';
    const volume = bids.length + asks.length;

    return `
      <div class="app-container">
        <h1>${this.selectedEvent.name}</h1>
        <p>Date: ${new Date(this.selectedEvent.date).toLocaleDateString()}</p>
        <p>Demand: ${this.selectedEvent.demandLevel} | Supply: ${this.selectedEvent.supplyLevel}</p>
        <div class="market-data">
          <p>Best Bid: $${bestBid}</p>
          <p>Best Ask: $${bestAsk}</p>
          <p>Spread: $${spread}</p>
          <p>Current Price: $${currentPrice}</p>
          <p>Trading Volume: ${volume}</p>
        </div>

        <div class="bid-ask-table">
          <div class="table-container">
            <div class="bids-table">
              <h3>Bids</h3>
              <table>
                <thead>
                  <tr>
                    <th>Price</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  ${bids.map(bid => `
                    <tr>
                      <td>$${bid.price}</td>
                      <td>${new Date(bid.timestamp).toLocaleTimeString()}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <div class="asks-table">
              <h3>Asks</h3>
              <table>
                <thead>
                  <tr>
                    <th>Price</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  ${asks.map(ask => `
                    <tr>
                      <td>$${ask.price}</td>
                      <td>${new Date(ask.timestamp).toLocaleTimeString()}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="actions">
          <button onclick="app.openBidModal()">Submit Bid</button>
          <button onclick="app.openAskModal()">Submit Ask</button>
          <button onclick="app.navigateTo('eventList')">Back to Events</button>
        </div>
      </div>
    `;
  }

  getUserName(userId) {
    const user = this.users.find(u => u.id === userId);
    return user ? `${user.firstName} ${user.lastName}` : 'Unknown';
  }

  openBidModal() {
    this.modalType = 'bid';
    this.renderModal();
  }

  openAskModal() {
    this.modalType = 'ask';
    this.renderModal();
  }

  renderModal() {
    const modalHTML = `
      <div id="modal" class="modal">
        <div class="modal-content">
          <span class="close" onclick="app.closeModal()">&times;</span>
          ${this.modalType === 'bid' ? this.renderBidForm() : this.renderAskForm()}
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  renderBidForm() {
    return `
      <h2>Submit a Bid</h2>
      <form onsubmit="event.preventDefault(); app.submitBid();">
        <label for="bidPrice">Price ($):</label>
        <input type="number" id="bidPrice" required min="0" step="0.01">
        <br><br>
        <button type="submit">Submit Bid</button>
      </form>
    `;
  }

  renderAskForm() {
    return `
      <h2>Submit an Ask</h2>
      <form onsubmit="event.preventDefault(); app.submitAsk();">
        <label for="askPrice">Price ($):</label>
        <input type="number" id="askPrice" required min="0" step="0.01">
        <br><br>
        <label for="ticketFile">Ticket PDF:</label>
        <input type="file" id="ticketFile" accept=".pdf" required>
        <br><br>
        <label>
          <input type="checkbox" id="termsAgreement" required>
          I agree to the terms and conditions for ticket transfer.
        </label>
        <br><br>
        <button type="submit">Submit Ask</button>
      </form>
    `;
  }

  submitBid() {
    const price = document.getElementById('bidPrice').value;
    if (price) {
      this.selectedEvent.bids.push({
        userId: Math.floor(Math.random() * this.users.length) + 1,
        price: parseFloat(price),
        timestamp: new Date().toISOString()
      });
      this.closeModal();
      this.render();
      alert('Bid submitted successfully!');
    }
  }

  submitAsk() {
    const price = document.getElementById('askPrice').value;
    const fileInput = document.getElementById('ticketFile');
    const termsCheckbox = document.getElementById('termsAgreement');
    if (price && fileInput.files.length > 0 && termsCheckbox.checked) {
      this.selectedEvent.asks.push({
        userId: Math.floor(Math.random() * this.users.length) + 1,
        price: parseFloat(price),
        timestamp: new Date().toISOString()
      });
      this.closeModal();
      this.render();
      alert('Ask submitted successfully!');
    } else {
      alert('Please fill in all fields and agree to terms.');
    }
  }

  closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
      modal.remove();
    }
  }
}

// Make app globally available for onclick handlers
window.app = new App();
