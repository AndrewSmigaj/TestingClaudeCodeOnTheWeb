# Silver Coin eBay Listing Application - Plan

## Overview
An automated application that fetches current silver spot prices and creates eBay listings for silver coins with randomized dates from specified ranges.

---

## 1. Core Features

### 1.1 Silver Price Fetching
- Fetch real-time silver spot prices from APIs
- Support multiple currencies
- Cache prices to avoid excessive API calls
- Update prices on configurable intervals

### 1.2 Coin Listing Generation
- Generate coin listings with random dates from specified ranges
- Calculate selling price based on spot price + premium
- Create compelling listing titles and descriptions
- Handle multiple coin types (e.g., American Silver Eagles, Morgan Dollars, Peace Dollars)

### 1.3 eBay Integration
- Authenticate with eBay API (OAuth 2.0)
- Create listings programmatically
- Support sandbox testing
- Handle listing errors and retries

---

## 2. Technical Requirements

### 2.1 Silver Price APIs (Options)

**Recommended: Metals.Dev**
- Free tier: 100 requests/month
- 60-second update frequency
- REST API with JSON responses
- Multiple currency support

**Alternative: MetalpriceAPI**
- Free tier available
- Real-time pricing
- Easy integration

**Alternative: Gold-API.com**
- Free tier, no credit card required
- Real-time and historical data

### 2.2 eBay API Requirements

**Authentication:**
- OAuth 2.0 flow
- App ID, Cert ID, Dev ID from eBay Developer Program
- Access tokens with appropriate scopes

**APIs to Use:**
- **Inventory API** (RESTful, modern) - Recommended for new implementations
- **Trading API** (SOAP-based, legacy) - Alternative option

**Required Scopes:**
- `https://api.ebay.com/oauth/api_scope/sell.inventory`
- `https://api.ebay.com/oauth/api_scope/sell.inventory.readonly`

**Environments:**
- Sandbox for testing
- Production for live listings

### 2.3 Tech Stack Recommendations

**Backend:**
- Node.js/TypeScript or Python
- Framework: Express (Node) or FastAPI (Python)

**Database:**
- SQLite for simple deployments
- PostgreSQL for production scale
- Store: listings history, price history, coin inventory

**APIs/Libraries:**
- eBay SDK (official or community libraries)
- Axios/Fetch for HTTP requests
- Cron/scheduled tasks for periodic price updates

**Configuration:**
- Environment variables for API keys
- JSON/YAML for coin catalog and settings

---

## 3. Data Models

### 3.1 Coin Types
```javascript
{
  type: "American Silver Eagle",
  weight_oz: 1.0,
  silver_content: 0.999, // 99.9% pure
  date_range: {
    start: 1986,
    end: 2024
  },
  base_premium_pct: 15, // % above spot
  condition_options: ["BU", "Proof", "Circulated"]
}
```

### 3.2 Listing
```javascript
{
  id: "listing_123",
  coin_type: "American Silver Eagle",
  year: 2015, // randomly selected from range
  condition: "BU",
  weight_oz: 1.0,
  spot_price_usd: 25.50,
  premium_pct: 15,
  listing_price_usd: 29.33,
  ebay_listing_id: "ebay_456",
  created_at: "2025-11-04T10:00:00Z",
  status: "active"
}
```

### 3.3 Price History
```javascript
{
  timestamp: "2025-11-04T10:00:00Z",
  silver_spot_usd: 25.50,
  currency: "USD",
  source: "metals.dev"
}
```

---

## 4. Application Architecture

### 4.1 Modules

```
silver-listing-app/
├── src/
│   ├── services/
│   │   ├── silverPrice.ts      # Fetch and cache silver prices
│   │   ├── ebayAuth.ts         # Handle eBay OAuth
│   │   ├── ebayListing.ts      # Create/manage listings
│   │   └── coinGenerator.ts    # Generate random coin data
│   ├── models/
│   │   ├── Coin.ts
│   │   ├── Listing.ts
│   │   └── PriceHistory.ts
│   ├── config/
│   │   ├── coinCatalog.json    # Define coin types and ranges
│   │   └── settings.json       # App configuration
│   ├── database/
│   │   └── db.ts               # Database setup and queries
│   ├── utils/
│   │   ├── priceCalculator.ts  # Calculate listing prices
│   │   └── logger.ts           # Logging
│   └── index.ts                # Main application
├── .env                        # API keys and secrets
├── package.json
└── README.md
```

### 4.2 Workflow

1. **Initialization:**
   - Load configuration
   - Authenticate with eBay API
   - Initialize database

2. **Price Fetching (Scheduled):**
   - Fetch current silver spot price every N minutes
   - Store in database
   - Calculate listing prices based on premiums

3. **Listing Creation:**
   - Select coin type from catalog
   - Generate random year from date range
   - Calculate selling price
   - Create eBay listing via API
   - Store listing details in database

4. **Monitoring:**
   - Track active listings
   - Handle sold items
   - Update prices if spot price changes significantly

---

## 5. Pricing Strategy

### 5.1 Base Premium Calculation
```
Listing Price = (Spot Price × Weight in oz) × (1 + Premium %)
```

### 5.2 Premium Factors
- **Coin Type:** Different coins command different premiums
  - American Silver Eagles: 15-25%
  - Generic rounds: 5-10%
  - Numismatic coins: Variable, potentially much higher

- **Condition:**
  - BU (Brilliant Uncirculated): Base premium
  - Proof: +10-20%
  - Circulated: -20-30%

- **Year/Rarity:**
  - Common years: Base premium
  - Key dates: +50-200%

### 5.3 Dynamic Pricing
- Adjust premiums based on market conditions
- Consider competitor pricing
- Factor in eBay fees (~13-15%)

---

## 6. Configuration Management

### 6.1 Environment Variables (.env)
```
# eBay API
EBAY_APP_ID=your_app_id
EBAY_CERT_ID=your_cert_id
EBAY_DEV_ID=your_dev_id
EBAY_ENVIRONMENT=sandbox # or production
EBAY_OAUTH_TOKEN=your_token

# Silver Price API
SILVER_API_KEY=your_api_key
SILVER_API_URL=https://metals.dev/api

# Application
PRICE_UPDATE_INTERVAL_MINUTES=60
DATABASE_URL=./data/listings.db
LOG_LEVEL=info
```

### 6.2 Coin Catalog (coinCatalog.json)
```json
{
  "coins": [
    {
      "id": "ase",
      "name": "American Silver Eagle",
      "weight_oz": 1.0,
      "purity": 0.999,
      "date_range": [1986, 2024],
      "base_premium": 0.18,
      "conditions": ["BU", "Proof"]
    },
    {
      "id": "morgan_dollar",
      "name": "Morgan Silver Dollar",
      "weight_oz": 0.77344,
      "purity": 0.900,
      "date_range": [1878, 1921],
      "base_premium": 0.35,
      "conditions": ["VF", "XF", "AU", "BU"]
    }
  ]
}
```

---

## 7. eBay Listing Template

### 7.1 Title Format
```
{Year} American Silver Eagle 1 oz .999 Fine Silver BU
{Year} Morgan Silver Dollar 90% Silver {Condition}
```

### 7.2 Description Template
```
**{Year} {Coin Name}**

**Specifications:**
- Weight: {weight} troy oz
- Purity: {purity} fine silver
- Condition: {condition}
- Year: {year}

**About Silver:**
Current silver spot price: ${spot_price}/oz
This coin contains {silver_content} oz of pure silver.

**Shipping:**
- Fast and secure shipping
- Carefully packaged

**Returns:**
- 30-day return policy

---
*Price based on current silver spot market rates plus premium for collectible value.*
```

---

## 8. Implementation Phases

### Phase 1: Core Infrastructure
- [ ] Set up project structure
- [ ] Implement silver price fetching
- [ ] Set up database
- [ ] Create coin data models

### Phase 2: eBay Integration
- [ ] Register eBay Developer account
- [ ] Implement OAuth authentication
- [ ] Test listing creation in sandbox
- [ ] Implement error handling and retries

### Phase 3: Listing Logic
- [ ] Implement coin generator (random dates)
- [ ] Implement price calculator
- [ ] Create listing templates
- [ ] Implement listing creation workflow

### Phase 4: Automation & Monitoring
- [ ] Schedule price updates
- [ ] Automated listing creation
- [ ] Monitoring dashboard
- [ ] Logging and alerting

### Phase 5: Production & Optimization
- [ ] Move to production eBay environment
- [ ] Optimize pricing strategy
- [ ] Add more coin types
- [ ] Performance optimization

---

## 9. Challenges & Considerations

### 9.1 Legal & Compliance
- **eBay Policies:** Ensure listings comply with eBay's coin and bullion policies
- **Inventory:** Must have actual inventory before listing
- **Taxes:** Properly handle sales tax
- **Precious Metals Regulations:** Comply with local laws

### 9.2 Technical Challenges
- **Rate Limiting:** Both silver price API and eBay API have rate limits
- **Authentication:** OAuth token refresh logic
- **Error Handling:** Network failures, API errors
- **Price Volatility:** Silver prices can change rapidly

### 9.3 Business Considerations
- **eBay Fees:** ~13-15% of sale price
- **Payment Processing:** PayPal/managed payments fees
- **Competition:** Many sellers in silver market
- **Margin:** Ensure premium covers fees and provides profit
- **Inventory Management:** Track what's listed vs. what's in stock

### 9.4 Best Practices
- Start with sandbox testing
- Implement comprehensive logging
- Use retry logic for API calls
- Monitor spot price changes
- Consider dynamic repricing for active listings
- Implement proper error notifications

---

## 10. Next Steps

1. **Set up eBay Developer Account**
   - Register at https://developer.ebay.com
   - Create sandbox and production keysets
   - Note down App ID, Cert ID, Dev ID

2. **Choose Silver Price API**
   - Sign up for Metals.Dev or alternative
   - Get API key
   - Test API endpoints

3. **Initialize Project**
   - Set up Git repository
   - Initialize Node.js/Python project
   - Install dependencies

4. **Build Core Modules**
   - Start with silver price service
   - Add database setup
   - Implement basic coin models

5. **Integrate eBay API**
   - Implement OAuth flow
   - Test listing creation in sandbox
   - Validate listing format

---

## Resources

- eBay Developer Program: https://developer.ebay.com
- eBay Inventory API Docs: https://developer.ebay.com/api-docs/sell/inventory/overview.html
- Metals.Dev API: https://metals.dev/docs
- eBay Selling Policies: https://www.ebay.com/help/policies/selling-policies
