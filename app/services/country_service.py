import requests
from config import Config


class CountryService:
    def __init__(self):
        self.base_url = Config.COUNTRIES_API_URL
        self._country_cache = {}

    def get_country_by_code(self, code):
        """Get country details by 2-letter code"""
        if code in self._country_cache:
            return self._country_cache[code]

        try:
            response = requests.get(
                f"{self.base_url}/alpha/{code}",
                timeout=10
            )
            response.raise_for_status()
            data = response.json()[0]

            country_data = {
                'name': data.get('name', {}).get('common'),
                'code': code,
                'capital': data.get('capital', [''])[0],
                'population': data.get('population'),
                'region': data.get('region'),
                'flag': data.get('flags', {}).get('png'),
                'latlng': data.get('latlng', [0, 0])
            }

            self._country_cache[code] = country_data
            return country_data
        except requests.exceptions.RequestException as e:
            print(f"Error fetching country data: {e}")
            return None

    def get_all_countries(self):
        """Get data for all supported countries"""
        countries = []
        for code in Config.SUPPORTED_COUNTRIES:
            country = self.get_country_by_code(code)
            if country:
                countries.append(country)
        return countries
