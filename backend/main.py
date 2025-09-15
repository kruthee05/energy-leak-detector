from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import pandas as pd
import json
import asyncio
import random
from datetime import datetime, timedelta
from typing import List, Dict, Any
import uvicorn

app = FastAPI(title="Energy Leak Detector API", version="1.0.0")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variable to store the dataset
energy_data = None

@app.on_event("startup")
async def startup_event():
    """Load the energy dataset on startup"""
    global energy_data
    try:
        energy_data = pd.read_csv('sample_energy_data.csv')
        print(f"Loaded {len(energy_data)} energy consumption records")
    except FileNotFoundError:
        print("Dataset not found. Please run generate_data.py first.")
        # Generate sample data if file doesn't exist
        from generate_data import generate_energy_data
        energy_data = generate_energy_data()
        energy_data.to_csv('sample_energy_data.csv', index=False)
        print(f"Generated and saved {len(energy_data)} records")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Energy Leak Detector API", "status": "running"}

@app.get("/data")
async def get_data():
    """Return the full energy consumption dataset"""
    if energy_data is None:
        raise HTTPException(status_code=500, detail="Dataset not loaded")
    
    # Convert to JSON-serializable format
    data_dict = energy_data.to_dict('records')
    return {
        "data": data_dict,
        "total_records": len(data_dict),
        "appliances": energy_data['appliance'].unique().tolist(),
        "date_range": {
            "start": energy_data['timestamp'].min(),
            "end": energy_data['timestamp'].max()
        }
    }

@app.get("/data/summary")
async def get_summary():
    """Return summary statistics for the dashboard"""
    if energy_data is None:
        raise HTTPException(status_code=500, detail="Dataset not loaded")
    
    # Calculate summary statistics
    total_baseline = energy_data['baseline_kwh'].sum()
    total_actual = energy_data['actual_kwh'].sum()
    total_alerts = energy_data['alert'].sum()
    
    # Get recent data (last 24 hours)
    recent_data = energy_data[energy_data['timestamp'] >= (datetime.now() - timedelta(hours=24)).isoformat()]
    
    # Per-appliance summary
    appliance_summary = recent_data.groupby('appliance').agg({
        'baseline_kwh': 'sum',
        'actual_kwh': 'sum',
        'alert': 'sum',
        'overconsumption_percent': 'mean'
    }).round(2).to_dict('index')
    
    return {
        "total_energy_consumed": round(total_actual, 2),
        "expected_consumption": round(total_baseline, 2),
        "actual_consumption": round(total_actual, 2),
        "consumption_difference_percent": round(((total_actual - total_baseline) / total_baseline) * 100, 2),
        "leaks_detected": int(total_alerts),
        "appliance_summary": appliance_summary,
        "savings_potential": {
            "energy_kwh": round(total_actual - total_baseline, 2),
            "cost_usd": round((total_actual - total_baseline) * 0.15, 2),  # $0.15 per kWh
            "percentage": round(((total_actual - total_baseline) / total_baseline) * 100, 2)
        }
    }

@app.get("/data/alerts")
async def get_alerts():
    """Return current active alerts"""
    if energy_data is None:
        raise HTTPException(status_code=500, detail="Dataset not loaded")
    
    # Get recent alerts (last 24 hours)
    recent_data = energy_data[energy_data['timestamp'] >= (datetime.now() - timedelta(hours=24)).isoformat()]
    alerts_data = recent_data[recent_data['alert'] == True]
    
    # Group by appliance and get latest alert for each
    latest_alerts = alerts_data.groupby('appliance').last().reset_index()
    
    alerts = []
    for _, row in latest_alerts.iterrows():
        severity = "high" if row['overconsumption_percent'] > 25 else "medium" if row['overconsumption_percent'] > 15 else "low"
        
        alerts.append({
            "id": len(alerts) + 1,
            "appliance": row['appliance'],
            "location": row['room'],
            "overconsumption": round(row['overconsumption_percent'], 1),
            "baseline": round(row['baseline_kwh'], 2),
            "current": round(row['actual_kwh'], 2),
            "severity": severity,
            "timestamp": row['timestamp']
        })
    
    return {"alerts": alerts, "total_alerts": len(alerts)}

@app.get("/stream")
async def stream_data():
    """Stream real-time energy consumption data via Server-Sent Events"""
    
    async def generate_stream():
        # Start from the most recent data
        if energy_data is not None:
            current_index = len(energy_data) - 1
        else:
            current_index = 0
        
        while True:
            try:
                if energy_data is not None and current_index < len(energy_data):
                    # Get the current row
                    row = energy_data.iloc[current_index]
                    
                    # Create the event data
                    event_data = {
                        "timestamp": row['timestamp'],
                        "appliance": row['appliance'],
                        "room": row['room'],
                        "baseline_kwh": round(row['baseline_kwh'], 4),
                        "actual_kwh": round(row['actual_kwh'], 4),
                        "alert": bool(row['alert']),
                        "overconsumption_percent": round(row['overconsumption_percent'], 2)
                    }
                    
                    # Send the event
                    yield f"data: {json.dumps(event_data)}\n\n"
                    
                    current_index += 1
                else:
                    # If we've reached the end, loop back to recent data
                    current_index = max(0, len(energy_data) - 100) if energy_data is not None else 0
                
                # Wait before sending the next event (simulate real-time)
                await asyncio.sleep(2)  # Send every 2 seconds
                
            except Exception as e:
                print(f"Error in stream: {e}")
                break
    
    return StreamingResponse(
        generate_stream(),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Cache-Control"
        }
    )

@app.get("/data/appliances")
async def get_appliances():
    """Return list of all appliances"""
    if energy_data is None:
        raise HTTPException(status_code=500, detail="Dataset not loaded")
    
    appliances = energy_data['appliance'].unique().tolist()
    return {"appliances": appliances}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)