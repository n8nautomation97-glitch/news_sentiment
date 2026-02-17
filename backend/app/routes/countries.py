from fastapi import APIRouter, HTTPException
from app.models.schemas import CountryInfo
from app.config import settings

router = APIRouter()


@router.get("/countries")
async def get_countries():
    """Get all supported Indian states and union territories."""
    try:
        # Return Indian states/UTs with basic info
        states_data = []

        for state in settings.supported_states:
            states_data.append({
                'name': state,
                'code': state.lower().replace(' ', '-'),
                'flag': '🇮🇳',
                'capital': '',
                'population': '',
                'region': 'India',
                'latlng': [20.5937, 78.9629],
            })

        if not states_data:
            raise HTTPException(status_code=503, detail="Unable to fetch state data")

        return states_data
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching states: {str(e)}")
