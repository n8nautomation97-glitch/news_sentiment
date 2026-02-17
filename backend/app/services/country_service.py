import asyncio
import httpx
from app.config import settings


# Simple in-memory cache
_country_cache: dict[str, dict] = {}


async def get_country_by_code(code: str) -> dict | None:
    """Fetch country metadata by ISO 3166-1 alpha-2 code."""
    # Check cache first
    if code in _country_cache:
        return _country_cache[code]

    try:
        from app.main import client

        url = f"{settings.restcountries_base_url}/alpha/{code}"
        response = await client.get(url)
        response.raise_for_status()
        data = response.json()

        # REST Countries API returns a list, get the first element
        if isinstance(data, list):
            data = data[0] if data else {}

        # Extract relevant fields
        country_info = {
            'name': data.get('name', {}).get('common', ''),
            'code': code,
            'capital': data.get('capital', [None])[0] if data.get('capital') else None,
            'population': data.get('population'),
            'region': data.get('region'),
            'flag': data.get('flags', {}).get('png', ''),
            'latlng': data.get('latlng', [0, 0]),
        }

        # Cache the result
        _country_cache[code] = country_info
        return country_info
    except Exception as e:
        print(f"Error fetching country {code}: {e}")
        return None


async def get_all_countries() -> list[dict]:
    """Get metadata for all supported countries (in parallel for speed)."""
    # Use asyncio.gather to fetch all countries concurrently
    tasks = [get_country_by_code(code) for code in settings.supported_countries]
    results = await asyncio.gather(*tasks, return_exceptions=False)

    # Filter out None results and exceptions
    return [r for r in results if isinstance(r, dict)]
