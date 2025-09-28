import sqlite3
import random
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
import pandas as pd
import numpy as np
from pathlib import Path
import json

class MarineDatabase:
    def __init__(self, db_path: str = ':memory:'):
        """Initialize the marine database.
        
        Args:
            db_path: Path to the SQLite database file. Use ':memory:' for in-memory DB.
        """
        self.db_path = db_path
        self.conn = sqlite3.connect(db_path)
        self.cursor = self.conn.cursor()
        self._create_tables()
        
        # Generate synthetic data if the tables are empty
        if self._is_database_empty():
            self._generate_synthetic_data()
    
    def _create_tables(self):
        """Create the necessary database tables."""
        self.cursor.execute('''
        CREATE TABLE IF NOT EXISTS marine_observations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TIMESTAMP,
            latitude REAL,
            longitude REAL,
            depth_m REAL,
            species TEXT,
            count INTEGER,
            temperature_C REAL,
            salinity_PSU REAL,
            oxygen_mgL REAL,
            pH REAL,
            chlorophyll_mg_m3 REAL,
            location_name TEXT,
            notes TEXT
        )
        ''')
        self.conn.commit()
    
    def _is_database_empty(self) -> bool:
        """Check if the database is empty."""
        self.cursor.execute("SELECT count(*) FROM sqlite_master WHERE type='table' AND name='marine_observations'")
        if self.cursor.fetchone()[0] == 0:
            return True
        self.cursor.execute("SELECT COUNT(*) FROM marine_observations")
        return self.cursor.fetchone()[0] == 0
    
    def _generate_synthetic_data(self, num_samples: int = 1000):
        """Generate synthetic marine observation data."""
        # Marine species commonly found in ocean observations
        species_list = [
            'Tuna', 'Shark', 'Dolphin', 'Whale', 'Jellyfish',
            'Squid', 'Octopus', 'Coral', 'Seahorse', 'Starfish',
            'Clownfish', 'Sea Turtle', 'Manta Ray', 'Clam', 'Lobster'
        ]
        
        # Common marine locations
        locations = [
            'Great Barrier Reef', 'Gulf of Mexico', 'Indian Ocean',
            'Pacific Ocean', 'Atlantic Ocean', 'Caribbean Sea',
            'Mediterranean Sea', 'Red Sea', 'Baltic Sea'
        ]
        
        # Generate timestamps over the last 5 years
        end_time = datetime.now()
        start_time = end_time - timedelta(days=5*365)
        
        # Generate synthetic data
        data = []
        for _ in range(num_samples):
            timestamp = start_time + timedelta(
                seconds=random.randint(0, int((end_time - start_time).total_seconds()))
            )
            
            # Generate random location
            location = random.choice(locations)
            
            # Generate random coordinates (simplified for demonstration)
            lat = round(random.uniform(-60, 60), 4)
            lon = round(random.uniform(-180, 180), 4)
            
            # Generate random observation data
            observation = {
                'timestamp': timestamp.isoformat(),
                'latitude': lat,
                'longitude': lon,
                'depth_m': round(random.uniform(0, 1000), 1),
                'species': random.choice(species_list),
                'count': random.randint(1, 1000),
                'temperature_C': round(random.uniform(-2, 35), 2),
                'salinity_PSU': round(random.uniform(30, 38), 2),
                'oxygen_mgL': round(random.uniform(2, 10), 2),
                'pH': round(random.uniform(7.5, 8.4), 2),
                'chlorophyll_mg_m3': round(random.uniform(0.1, 10), 3),
                'location_name': location,
                'notes': ''
            }
            data.append(observation)
        
        # Insert data into database
        columns = ', '.join(data[0].keys())
        placeholders = ', '.join(['?'] * len(data[0]))
        query = f"INSERT INTO marine_observations ({columns}) VALUES ({placeholders})"
        
        for row in data:
            self.cursor.execute(query, list(row.values()))
        
        self.conn.commit()
    
    def query(self, sql: str, params: tuple = ()) -> List[Dict[str, Any]]:
        """Execute a SQL query and return results as a list of dictionaries."""
        try:
            self.cursor.execute(sql, params)
            columns = [desc[0] for desc in self.cursor.description]
            return [dict(zip(columns, row)) for row in self.cursor.fetchall()]
        except sqlite3.Error as e:
            print(f"Database error: {e}")
            return []
    
    def get_species_distribution(self, location: Optional[str] = None) -> List[Dict[str, Any]]:
        """Get species distribution data."""
        query = """
        SELECT species, SUM(count) as total_count, AVG(temperature_C) as avg_temp,
               AVG(salinity_PSU) as avg_salinity, location_name
        FROM marine_observations
        """
        
        params = ()
        if location:
            query += " WHERE location_name = ?"
            params = (location,)
        
        query += " GROUP BY species, location_name ORDER BY total_count DESC"
        
        return self.query(query, params)
    
    def get_environmental_conditions(self, species: Optional[str] = None) -> List[Dict[str, Any]]:
        """Get environmental conditions for a specific species or all species."""
        query = """
        SELECT 
            species,
            AVG(temperature_C) as avg_temp,
            AVG(salinity_PSU) as avg_salinity,
            AVG(oxygen_mgL) as avg_oxygen,
            AVG(pH) as avg_ph,
            AVG(chlorophyll_mg_m3) as avg_chlorophyll,
            COUNT(*) as observation_count
        FROM marine_observations
        """
        
        params = ()
        if species:
            query += " WHERE species = ?"
            params = (species,)
        
        query += " GROUP BY species"
        
        return self.query(query, params)
    
    def get_location_insights(self, location: str) -> Dict[str, Any]:
        """Get comprehensive insights for a specific location."""
        # Get basic stats
        stats_query = """
        SELECT 
            COUNT(*) as total_observations,
            COUNT(DISTINCT species) as unique_species,
            AVG(temperature_C) as avg_temp,
            AVG(salinity_PSU) as avg_salinity,
            MIN(timestamp) as first_observation,
            MAX(timestamp) as last_observation
        FROM marine_observations
        WHERE location_name = ?
        """
        
        stats = self.query(stats_query, (location,))
        if not stats:
            return {"error": f"No data found for location: {location}"}
        
        # Get top species
        species_query = """
        SELECT species, SUM(count) as total_count
        FROM marine_observations
        WHERE location_name = ?
        GROUP BY species
        ORDER BY total_count DESC
        LIMIT 5
        """
        
        top_species = self.query(species_query, (location,))
        
        # Get environmental trends
        trends_query = """
        SELECT 
            strftime('%Y-%m', timestamp) as month,
            AVG(temperature_C) as avg_temp,
            AVG(salinity_PSU) as avg_salinity,
            AVG(oxygen_mgL) as avg_oxygen
        FROM marine_observations
        WHERE location_name = ?
        GROUP BY strftime('%Y-%m', timestamp)
        ORDER BY month
        """
        
        trends = self.query(trends_query, (location,))
        
        return {
            "location": location,
            "statistics": stats[0],
            "top_species": top_species,
            "trends": trends
        }
    
    def close(self):
        """Close the database connection."""
        self.conn.close()

# Create a global database instance
db = MarineDatabase('marine_data.db')

def get_database() -> MarineDatabase:
    """Get the database instance."""
    return db

# Example usage
if __name__ == "__main__":
    # Initialize the database (this will generate synthetic data if needed)
    db = MarineDatabase('marine_data.db')
    
    # Example queries
    print("Top 5 species by count:")
    species_data = db.get_species_distribution()
    for item in species_data[:5]:
        print(f"{item['species']}: {item['total_count']} specimens")
    
    print("\nEnvironmental conditions for Tuna:")
    tuna_data = db.get_environmental_conditions("Tuna")
    if tuna_data:
        print(f"Average temperature: {tuna_data[0]['avg_temp']:.2f}°C")
        print(f"Average salinity: {tuna_data[0]['avg_salinity']:.2f} PSU")
    
    # Close the database connection when done
    db.close()