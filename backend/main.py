from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
import requests
from datetime import datetime, timedelta
import yfinance as yf

app = FastAPI(title="Atlas API", version="2.0.0")

# Enable CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Config ---
NEWSDATA_API_KEY = "pub_52f0ec2368d14c55a35946fadb41fe16"

# --- Cache ---
cache = {
    "stocks": {"data": None, "expires": None},
    "news": {"data": None, "expires": None}
}

# --- Data Models ---
class Event(BaseModel):
    id: int
    title: str
    impact: str
    time: str
    region: str
    source: Optional[str] = None

class MarketTicker(BaseModel):
    symbol: str
    price: str
    change: str
    is_down: bool

# --- Stock Symbols ---
STOCK_SYMBOLS = {
    "RELIANCE.NS": "RELIANCE",
    "TCS.NS": "TCS",
    "HDFCBANK.NS": "HDFC",
    "INFY.NS": "INFY",
    "ICICIBANK.NS": "ICICI",
}

INDEX_SYMBOLS = {
    "^NSEI": "NIFTY",
    "^BSESN": "SENSEX",
}

def get_stock_data():
    """Fetch live stock data from Yahoo Finance"""
    now = datetime.now()
    
    # Check cache
    if cache["stocks"]["data"] and cache["stocks"]["expires"] and now < cache["stocks"]["expires"]:
        return cache["stocks"]["data"]
    
    tickers = []
    
    try:
        # Fetch index data
        for symbol, name in INDEX_SYMBOLS.items():
            try:
                stock = yf.Ticker(symbol)
                info = stock.fast_info
                price = info.last_price
                prev_close = info.previous_close
                change_pct = ((price - prev_close) / prev_close) * 100 if prev_close else 0
                
                tickers.append({
                    "symbol": name,
                    "price": f"₹{price:,.0f}",
                    "change": f"{change_pct:+.2f}%",
                    "is_down": change_pct < 0
                })
            except Exception:
                pass
        
        # Fetch stock data
        for symbol, name in STOCK_SYMBOLS.items():
            try:
                stock = yf.Ticker(symbol)
                info = stock.fast_info
                price = info.last_price
                prev_close = info.previous_close
                change_pct = ((price - prev_close) / prev_close) * 100 if prev_close else 0
                
                tickers.append({
                    "symbol": name,
                    "price": f"₹{price:,.0f}",
                    "change": f"{change_pct:+.2f}%",
                    "is_down": change_pct < 0
                })
            except Exception:
                pass
        
        # Add USD/INR
        try:
            usdinr = yf.Ticker("INR=X")
            info = usdinr.fast_info
            price = info.last_price
            prev_close = info.previous_close
            change_pct = ((price - prev_close) / prev_close) * 100 if prev_close else 0
            tickers.append({
                "symbol": "USD/INR",
                "price": f"₹{price:.2f}",
                "change": f"{change_pct:+.2f}%",
                "is_down": change_pct < 0
            })
        except Exception:
            pass
        
        # Cache for 60 seconds
        if tickers:
            cache["stocks"]["data"] = tickers
            cache["stocks"]["expires"] = now + timedelta(seconds=60)
        
        return tickers
        
    except Exception as e:
        print(f"Stock fetch error: {e}")
        return []

def get_news_data():
    """Fetch live news from NewsData.io"""
    now = datetime.now()
    
    # Check cache (5 min for news)
    if cache["news"]["data"] and cache["news"]["expires"] and now < cache["news"]["expires"]:
        return cache["news"]["data"]
    
    if not NEWSDATA_API_KEY:
        # Return fallback if no API key
        return [
            {"id": 1, "title": "Set NEWSDATA_API_KEY for live news", "impact": "warning", "time": "now", "region": "System", "source": "Atlas"}
        ]
    
    try:
        url = "https://newsdata.io/api/1/latest"
        params = {
            "apikey": NEWSDATA_API_KEY,
            "country": "in,us,gb,ru,cn",
            "category": "business,politics,world,technology",
            "language": "en",
            "size": 10
        }
        
        response = requests.get(url, params=params, timeout=10)
        data = response.json()
        
        events = []
        if data.get("status") == "success" and data.get("results"):
            for i, article in enumerate(data["results"][:10]):
                title = article.get("title", "")[:100]
                source = article.get("source_id", "News")
                pub_date = article.get("pubDate", "")
                country = article.get("country", ["World"])[0] if article.get("country") else "World"
                
                # Calculate time ago
                time_str = "now"
                if pub_date:
                    try:
                        pub_time = datetime.fromisoformat(pub_date.replace("Z", "+00:00"))
                        diff = now - pub_time.replace(tzinfo=None)
                        if diff.days > 0:
                            time_str = f"{diff.days}d"
                        elif diff.seconds > 3600:
                            time_str = f"{diff.seconds // 3600}h"
                        elif diff.seconds > 60:
                            time_str = f"{diff.seconds // 60}m"
                    except:
                        time_str = "recent"
                
                # Determine impact based on keywords
                title_lower = title.lower()
                if any(w in title_lower for w in ["crash", "fall", "drop", "loss", "crisis", "war"]):
                    impact = "danger"
                elif any(w in title_lower for w in ["rise", "gain", "growth", "surge", "deal"]):
                    impact = "success"
                else:
                    impact = "warning"
                
                events.append({
                    "id": i + 1,
                    "title": title,
                    "impact": impact,
                    "time": time_str,
                    "region": country.upper()[:10],
                    "source": source
                })
        
        # Cache for 5 minutes
        if events:
            cache["news"]["data"] = events
            cache["news"]["expires"] = now + timedelta(minutes=5)
        
        return events if events else [{"id": 1, "title": "No news available", "impact": "warning", "time": "now", "region": "System", "source": "Atlas"}]
        
    except Exception as e:
        print(f"News fetch error: {e}")
        return [{"id": 1, "title": f"News API error", "impact": "danger", "time": "now", "region": "System", "source": "Atlas"}]

# --- Endpoints ---
@app.get("/")
def read_root():
    return {
        "status": "Atlas API Online",
        "version": "2.0.0",
        "timestamp": datetime.now().isoformat(),
        "news_api": "configured" if NEWSDATA_API_KEY else "missing key"
    }

@app.get("/api/events", response_model=List[Event])
def get_events():
    return get_news_data()

@app.get("/api/market-data", response_model=List[MarketTicker])
def get_market_data():
    return get_stock_data()

@app.get("/api/stock/{symbol}")
def search_stock(symbol: str):
    """Search for any stock by symbol"""
    try:
        # Try Indian stock first (NSE)
        ticker_symbol = f"{symbol.upper()}.NS"
        stock = yf.Ticker(ticker_symbol)
        info = stock.fast_info
        
        if not info.last_price:
            # Try without .NS suffix
            stock = yf.Ticker(symbol.upper())
            info = stock.fast_info
        
        if not info.last_price:
            return {"error": "Stock not found"}
        
        price = info.last_price
        prev_close = info.previous_close
        change_pct = ((price - prev_close) / prev_close) * 100 if prev_close else 0
        
        return {
            "symbol": symbol.upper(),
            "price": f"₹{price:,.2f}",
            "change": f"{change_pct:+.2f}%",
            "is_down": change_pct < 0
        }
    except Exception as e:
        print(f"Stock search error: {e}")
        return {"error": "Stock not found"}

# --- AI Analysis Endpoint ---
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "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")

@app.post("/api/analyze")
async def analyze_scenario(data: dict):
    """Generate AI analysis for a geopolitical scenario"""
    scenario = data.get("scenario", "")
    severity = data.get("severity", "moderate")
    context = data.get("context", "")
    
    if not OPENROUTER_API_KEY:
        return {"analysis": "AI analysis unavailable. Set OPENROUTER_API_KEY environment variable."}
    
    try:
        prompt = f"""You are a financial analyst specializing in geopolitical risk assessment for Indian markets.

Scenario: {scenario}
Severity: {severity}
Additional Context: {context}

Provide a detailed but concise analysis (3-4 paragraphs) covering:
1. Immediate market impact on NIFTY, SENSEX, and key sectors
2. Historical precedents and how markets reacted
3. Sectors most affected (positive and negative)
4. Recommended portfolio actions and hedging strategies
5. Expected timeline for market recovery

Focus on Indian stock market context with specific sector names (IT, Banking, FMCG, Pharma, Auto, Metals, Energy).
Be specific with percentage estimates where possible.
Keep the tone professional but accessible."""

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "ATLAS Risk Simulator"
            },
            json={
                "model": "google/gemini-3-flash-preview",
                "messages": [{"role": "user", "content": prompt}],
                "max_tokens": 800
            },
            timeout=60
        )
        
        if response.status_code == 200:
            result = response.json()
            print(f"OpenRouter response: {result}")
            # Handle different response formats
            if "choices" in result and len(result["choices"]) > 0:
                msg = result["choices"][0].get("message", {})
                analysis = msg.get("content", "")
                if not analysis:
                    analysis = result["choices"][0].get("text", "")
            else:
                analysis = str(result)
            return {"analysis": analysis if analysis else "No analysis generated."}
        else:
            print(f"OpenRouter error: {response.status_code} - {response.text}")
            return {"analysis": f"API error {response.status_code}. Check backend logs."}
            
    except Exception as e:
        print(f"AI analysis error: {e}")
        return {"analysis": f"Error: {str(e)}"}

if __name__ == "__main__":
    import uvicorn
    print("Starting Atlas API v2.0...")
    print(f"NewsData API Key: {'Configured' if NEWSDATA_API_KEY else 'NOT SET'}")
    print(f"OpenRouter API Key: {'Configured' if OPENROUTER_API_KEY else 'NOT SET'}")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

