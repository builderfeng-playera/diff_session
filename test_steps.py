#!/usr/bin/env python3
"""
Test script for Step 1 and Step 2 of DIFF
"""
import json
import requests
import sys

API_BASE = "http://localhost:8000/api/v1"

def test_step1_create_target():
    """Test Step 1: Create Target"""
    print("=" * 60)
    print("Testing Step 1: Create Target")
    print("=" * 60)
    
    payload = {
        "title": "SFI Complex Systems Summer School",
        "source_text": """The Santa Fe Institute Complex Systems Summer School (CSSS) is a 4-week intensive residential program running from June 8 to July 4, 2025. The program brings together 50-60 participants from diverse disciplines including physics, biology, computer science, economics, and social sciences.

Core Topics:
- Nonlinear dynamics and chaos theory
- Scaling theory and power laws
- Information theory and entropy
- Network science and graph theory
- Agent-based modeling and simulation
- Complex adaptive systems
- Interdisciplinary research methods

Participants work in small teams on collaborative research projects, applying complex systems thinking to real-world problems. The program emphasizes hands-on computational work, mathematical modeling, and scientific communication.

Requirements:
- Strong quantitative background
- Programming experience (Python preferred)
- Ability to work in interdisciplinary teams
- Interest in complex systems research
- Willingness to engage with diverse perspectives""",
        "context_type": "summer_school"
    }
    
    try:
        response = requests.post(
            f"{API_BASE}/targets/",
            json=payload,
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            data = response.json()
            print("\n✅ Target created successfully!")
            print(f"Target ID: {data['id']}")
            print(f"Title: {data['title']}")
            print(f"Context Type: {data['context_type']}")
            return data['id']
        else:
            print(f"\n❌ Error creating target:")
            print(f"Response: {response.text}")
            try:
                error_data = response.json()
                print(f"Error Detail: {error_data.get('detail', 'Unknown error')}")
            except:
                pass
            return None
            
    except requests.exceptions.ConnectionError:
        print("\n❌ Cannot connect to API. Is the server running on port 8000?")
        return None
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        return None

def test_step2_parse_target(target_id):
    """Test Step 2: Parse Target"""
    if not target_id:
        print("\n⚠️  Skipping Step 2 test - no target ID available")
        return
    
    print("\n" + "=" * 60)
    print("Testing Step 2: Parse Target")
    print("=" * 60)
    
    try:
        print(f"\nCalling parse endpoint for target: {target_id}")
        response = requests.post(
            f"{API_BASE}/targets/{target_id}/parse",
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print("\n✅ Target parsed successfully!")
            print(f"Summary: {data.get('summary', 'N/A')[:100]}...")
            print(f"Total Competencies: {data.get('total_competencies', 0)}")
            
            if data.get('competencies'):
                print("\nCompetencies extracted:")
                for idx, comp in enumerate(data['competencies'][:3], 1):
                    print(f"\n  {idx}. {comp['name']}")
                    print(f"     Weight: {comp['weight']*100:.0f}%")
                    print(f"     Description: {comp['description'][:80]}...")
        else:
            print(f"\n❌ Error parsing target:")
            print(f"Response: {response.text}")
            try:
                error_data = response.json()
                print(f"Error Detail: {error_data.get('detail', 'Unknown error')}")
            except:
                pass
                
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    print("\n🧪 DIFF API Test - Steps 1 & 2\n")
    
    # Test Step 1
    target_id = test_step1_create_target()
    
    # Test Step 2
    test_step2_parse_target(target_id)
    
    print("\n" + "=" * 60)
    print("Test Complete")
    print("=" * 60)
