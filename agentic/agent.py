from typing import Dict, Any, List, Optional
from datetime import datetime
import json
from .database import get_database
from google.adk.agents import Agent
from google.adk.tools import FunctionTool, ToolContext
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize the database
db = get_database()

# ----------------------
# Tool Definitions
# ----------------------

def get_species_distribution(tool_context: ToolContext, location: Optional[str] = None) -> Dict[str, Any]:
    """
    Get species distribution data for a specific location or all locations.
    
    Args:
        tool_context: The tool context.
        location: Optional location name to filter by.
        
    Returns:
        Dictionary containing species distribution data.
    """
    try:
        results = db.get_species_distribution(location)
        return {
            "status": "success",
            "data": results,
            "location": location or "all locations",
            "count": len(results)
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

def get_environmental_conditions(tool_context: ToolContext, species: Optional[str] = None) -> Dict[str, Any]:
    """
    Get environmental conditions for a specific species or all species.
    
    Args:
        tool_context: The tool context.
        species: Optional species name to filter by.
        
    Returns:
        Dictionary containing environmental condition data.
    """
    try:
        results = db.get_environmental_conditions(species)
        return {
            "status": "success",
            "data": results,
            "species": species or "all species",
            "count": len(results)
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

def get_location_insights(tool_context: ToolContext, location: str) -> Dict[str, Any]:
    """
    Get comprehensive insights for a specific location.
    
    Args:
        tool_context: The tool context.
        location: The location to get insights for.
        
    Returns:
        Dictionary containing location insights.
    """
    try:
        insights = db.get_location_insights(location)
        return {
            "status": "success",
            "location": location,
            "insights": insights
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

def execute_custom_query(tool_context: ToolContext, query: str) -> Dict[str, Any]:
    """
    Execute a custom SQL query against the database.
    
    WARNING: This is a powerful tool that can execute any SQL query.
    Use with caution and never expose to untrusted users.
    
    Args:
        tool_context: The tool context.
        query: The SQL query to execute.
        
    Returns:
        Dictionary containing query results.
    """
    try:
        # For security, you might want to add query validation here
        results = db.query(query)
        return {
            "status": "success",
            "query": query,
            "results": results,
            "count": len(results)
        }
    except Exception as e:
        return {"status": "error", "message": str(e), "query": query}

# Create tool instances
species_distribution_tool = FunctionTool(
    func=get_species_distribution,

)

environmental_conditions_tool = FunctionTool(
    func=get_environmental_conditions,
)

location_insights_tool = FunctionTool(
    func=get_location_insights,
)

custom_query_tool = FunctionTool(
    func=execute_custom_query,

)

# ----------------------
# Agent Definition
# ----------------------

# Initialize the language model
model = "gemini-2.0-flash"  # or any other supported model

# Create the marine data agent
root_agent = Agent(
    name="MarineDataAnalyst",
    model=model,
    description="An AI agent specialized in analyzing marine data and providing insights about ocean observations.",
    instruction="""
    You are a marine data analyst AI assistant. Your role is to help users explore and 
    understand marine observation data. You can provide information about species distribution, 
    environmental conditions, and location-based insights.
    
    When responding to user queries:
    1. Be clear and concise in your explanations
    2. Use the available tools to gather relevant data
    3. Provide context and insights based on the data
    4. If the data is limited, acknowledge the limitations
    5. For complex queries, break down the analysis into clear steps
    
    Available data includes:
    - Marine species observations
    - Environmental parameters (temperature, salinity, oxygen, pH, chlorophyll)
    - Location-based data from various marine regions
    
    Always verify your responses against the data and be transparent about uncertainties.
    """,
    tools=[
        species_distribution_tool,
        environmental_conditions_tool,
        location_insights_tool,
        custom_query_tool  # Note: Be cautious with exposing this to end-users
    ],
    # state={
    #     "last_updated": datetime.now().isoformat(),
    #     "data_sources": ["marine_observations"],
    #     "supported_locations": [
    #         "Great Barrier Reef", "Gulf of Mexico", "Indian Ocean",
    #         "Pacific Ocean", "Atlantic Ocean", "Caribbean Sea",
    #         "Mediterranean Sea", "Red Sea", "Baltic Sea"
    #     ]
    # }
)

def chat_with_marine_agent(user_query: str) -> str:
    """
    Process a user query using the marine agent.
    
    Args:
        user_query: The user's natural language query.
        
    Returns:
        The agent's response as a string.
    """
    try:
        # In a real application, you would use the agent's chat method
        # For this example, we'll simulate a simple response
        response = f"""
        [Marine Data Analyst]
        
        I've processed your query: "{user_query}"
        
        To provide a complete response, I would use the available tools to:
        1. Analyze species distribution data
        2. Check environmental conditions
        3. Provide location-based insights
        
        In a real implementation, I would use the appropriate tools to gather 
        the necessary data and generate a detailed response.
        
        Would you like me to help you explore specific marine data?
        For example, you could ask:
        - "What species are most common in the Pacific Ocean?"
        - "What are the environmental conditions for dolphins?"
        - "Tell me about marine life in the Great Barrier Reef"
        """
        
        return response
    except Exception as e:
        return f"An error occurred: {str(e)}"

# Example usage
if __name__ == "__main__":
    print("Marine Data Analyst Assistant")
    print("Type 'exit' to quit\n")
    
    while True:
        user_input = input("You: ")
        if user_input.lower() in ['exit', 'quit', 'bye']:
            print("Goodbye!")
            break
            
        response = chat_with_marine_agent(user_input)
        print("\n" + response + "\n")
