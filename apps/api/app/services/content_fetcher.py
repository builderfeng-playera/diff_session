# ============================================================
# DIFF API — Content Fetcher Service
# Fetches and extracts text content from URLs
# ============================================================

import httpx
from bs4 import BeautifulSoup


async def fetch_url_content(url: str) -> str:
    """
    Fetch content from a URL and extract readable text.
    
    Args:
        url: The URL to fetch
        
    Returns:
        Extracted text content
        
    Raises:
        httpx.HTTPError: If the request fails
        ValueError: If the URL is invalid or content cannot be extracted
    """
    async with httpx.AsyncClient(timeout=30.0, follow_redirects=True) as client:
        try:
            response = await client.get(url)
            response.raise_for_status()
            
            # Parse HTML and extract text
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Remove script and style elements
            for script in soup(["script", "style", "nav", "header", "footer"]):
                script.decompose()
            
            # Get text content
            text = soup.get_text(separator='\n', strip=True)
            
            # Clean up excessive whitespace
            lines = [line.strip() for line in text.split('\n') if line.strip()]
            content = '\n'.join(lines)
            
            if not content or len(content) < 100:
                raise ValueError(f"Extracted content too short or empty from {url}")
            
            return content
            
        except httpx.HTTPError as e:
            raise ValueError(f"Failed to fetch URL {url}: {str(e)}")
        except Exception as e:
            raise ValueError(f"Error processing content from {url}: {str(e)}")
