# 🛒 DukaanSaathi – Smart Kirana Business Assistant

**Tagline: We don't just help shopkeepers record their sales. We help them prepare for their next sale.**

🌐 **Live Website:** https://nagaharshithavukatla-wq.github.io/Echo-Chambers/

📂 **GitHub Repository:** https://github.com/nagaharshithavukatla-wq/Echo-Chambers

---

## 1. Project Overview

DukaanSaathi is a smart and simple business management assistant designed for small Indian kirana shop owners.

Many local shopkeepers still manage their daily business operations manually using notebooks, calculators, and memory. This makes it difficult to track inventory, calculate profits, monitor sales, and predict stock requirements.

DukaanSaathi brings these essential business activities into one easy-to-use digital platform.

It helps shopkeepers manage products, record sales, monitor inventory, understand profitability, and make better business decisions.

## 2. Problem Statement

Small kirana shop owners face several challenges:

- Manual inventory management.
- Difficulty identifying products running out of stock.
- Incorrect stock calculations after sales.
- Lack of clear sales and profit information.
- Difficulty deciding when and how much stock to reorder.
- Limited access to affordable digital business tools.

## 3. Our Solution

DukaanSaathi provides a lightweight business assistant with product management, sales tracking, stock monitoring, and intelligent business insights.

It focuses on three major concepts:

- **StockPulse:** Helps predict upcoming stock requirements.
- **ProfitGuard:** Helps prevent accidental loss-making sales.
- **LocalFirst:** Stores business information locally in the browser for offline-friendly core operations.

## 4. Key Features

### 📊 Dashboard
- Overview of business performance.
- Total products and sales.
- Low-stock and out-of-stock alerts.
- Recent business activity.

### 📦 Product Management
- Add, edit, and delete products.
- Maintain purchase and selling prices.
- Track available stock.
- Search and manage products.

### 💰 Sales Management
- Record product sales.
- Calculate sales amounts.
- Automatically deduct sold quantities from inventory.
- Maintain sales records.

### 📈 StockPulse – Smart Stock Forecasting
- Calculates average daily product demand.
- Estimates how many days the current stock may last.
- Suggests reorder quantities.
- Highlights products that may run out soon.

### 🛡️ ProfitGuard – Profit Protection
- Compares purchase cost and selling price.
- Calculates gross profit per unit.
- Warns against selling below purchase cost.
- Preserves historical purchase costs for recorded sales.

### 💡 Business Insights
- Helps understand sales performance.
- Provides useful inventory and business information.

### 💾 LocalFirst – Offline-Friendly Storage
- Uses browser localStorage.
- Saves products and sales locally.
- Preserves data after refreshing the browser.
- Supports core operations without requiring a cloud database.

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality and calculations |
| localStorage | Local data persistence |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Pages | Website deployment |

## 6. StockPulse Calculation

**Average Daily Demand**

Average Daily Demand = Units Sold in Last 7 Days / 7

**Estimated Days Remaining**

Estimated Days Remaining = Current Stock / Average Daily Demand

**Suggested Reorder Quantity**

Reorder Quantity = max(0, (7 × Average Daily Demand) + 2 − Current Stock)

StockPulse uses recent recorded sales to estimate future stock requirements. Predictions are not shown as reliable when sales history is insufficient.

## 7. ProfitGuard Calculation

**Gross Profit Per Unit**

Gross Profit = Selling Price − Purchase Cost

ProfitGuard identifies products where the selling price is lower than the purchase cost and warns the shopkeeper.

## 8. How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html`.
4. Run using the Live Server extension or open the HTML file in a browser.

### Project Structure

```text
DukaanSaathi/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 9. Future Enhancements

- Multi-language support, including Telugu.
- Advanced sales analytics and visual reports.
- Supplier management and reorder assistance.
- Data backup and export.
- Secure cloud synchronization.
- Advanced demand forecasting.

## 10. Project Impact

DukaanSaathi aims to make digital business management simpler and more accessible for small kirana shop owners.

By bringing inventory tracking, sales recording, stock forecasting, and profit protection together, it helps shopkeepers make more informed daily business decisions.

**DukaanSaathi – Making every small shop smarter.**

---

*Developed as a hackathon project.*
## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Product Management
![Products](screenshots/products.png)

### New Billing
![New Billing](screenshots/new-billing.png)

### Sales History
![Sales History](screenshots/sales-history.png)

### Stock Levels
![Stock Levels](screenshots/stock-levels.png)

### Reports & Analytics
![Reports](screenshots/reports.png)

### Business Insights
![Business Insights](screenshots/business-insights.png)

### Settings
![Settings](screenshots/settings.png)