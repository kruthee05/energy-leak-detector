import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

def generate_energy_data():
    """Generate synthetic energy consumption data for multiple appliances"""
    
    # Define appliances and their baseline consumption (kWh per hour)
    appliances = {
        'AC_Unit_1': {'baseline': 2.5, 'variance': 0.3, 'room': 'Living Room'},
        'AC_Unit_2': {'baseline': 2.8, 'variance': 0.4, 'room': 'Bedroom'},
        'Refrigerator': {'baseline': 0.15, 'variance': 0.05, 'room': 'Kitchen'},
        'Water_Heater': {'baseline': 0.8, 'variance': 0.2, 'room': 'Basement'},
        'Lighting': {'baseline': 0.3, 'variance': 0.1, 'room': 'Various'},
        'Electronics': {'baseline': 0.4, 'variance': 0.15, 'room': 'Office'},
        'Washing_Machine': {'baseline': 1.2, 'variance': 0.3, 'room': 'Laundry'},
        'Dishwasher': {'baseline': 0.9, 'variance': 0.2, 'room': 'Kitchen'},
        'Dryer': {'baseline': 2.0, 'variance': 0.4, 'room': 'Laundry'},
        'Pool_Pump': {'baseline': 1.5, 'variance': 0.2, 'room': 'Outdoor'}
    }
    
    # Generate data for the last 7 days with minute resolution
    start_time = datetime.now() - timedelta(days=7)
    end_time = datetime.now()
    
    # Create minute-by-minute timestamps
    timestamps = pd.date_range(start=start_time, end=end_time, freq='1min')
    
    data = []
    
    for timestamp in timestamps:
        for appliance, config in appliances.items():
            # Base consumption with some randomness
            base_consumption = config['baseline'] / 60  # Convert hourly to per-minute
            
            # Add time-based patterns
            hour = timestamp.hour
            day_of_week = timestamp.weekday()
            
            # Higher consumption during peak hours (6-9 AM, 6-9 PM)
            peak_multiplier = 1.0
            if 6 <= hour <= 9 or 18 <= hour <= 21:
                peak_multiplier = 1.2
            elif 22 <= hour or hour <= 5:  # Night time
                peak_multiplier = 0.7
            
            # Weekend patterns
            weekend_multiplier = 1.0
            if day_of_week >= 5:  # Weekend
                weekend_multiplier = 1.1
            
            # Add random variance
            variance = np.random.normal(0, config['variance'] / 60)
            
            # Calculate actual consumption
            actual_consumption = base_consumption * peak_multiplier * weekend_multiplier + variance
            actual_consumption = max(0, actual_consumption)  # Ensure non-negative
            
            # Calculate baseline (expected consumption)
            baseline_consumption = base_consumption * peak_multiplier * weekend_multiplier
            
            # Determine if there's an alert (15% above baseline)
            alert_threshold = baseline_consumption * 1.15
            has_alert = actual_consumption > alert_threshold
            
            # Add occasional energy leaks (spikes)
            if random.random() < 0.05:  # 5% chance of a leak
                leak_multiplier = random.uniform(1.2, 2.0)
                actual_consumption *= leak_multiplier
                has_alert = True
            
            data.append({
                'timestamp': timestamp.isoformat(),
                'appliance': appliance,
                'room': config['room'],
                'baseline_kwh': round(baseline_consumption, 4),
                'actual_kwh': round(actual_consumption, 4),
                'alert': has_alert,
                'overconsumption_percent': round(((actual_consumption - baseline_consumption) / baseline_consumption) * 100, 2) if baseline_consumption > 0 else 0
            })
    
    return pd.DataFrame(data)

def save_data():
    """Generate and save the synthetic dataset"""
    print("Generating synthetic energy consumption data...")
    df = generate_energy_data()
    
    # Save to CSV
    df.to_csv('sample_energy_data.csv', index=False)
    print(f"Generated {len(df)} records for {df['appliance'].nunique()} appliances")
    print(f"Data saved to sample_energy_data.csv")
    
    # Print summary statistics
    print("\nSummary by appliance:")
    summary = df.groupby('appliance').agg({
        'baseline_kwh': 'sum',
        'actual_kwh': 'sum',
        'alert': 'sum',
        'overconsumption_percent': 'mean'
    }).round(2)
    print(summary)
    
    return df

if __name__ == "__main__":
    save_data()