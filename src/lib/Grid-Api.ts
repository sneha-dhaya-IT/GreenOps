// This fetches real-time carbon intensity from the UK National Grid (Free/Open API)
// Documentation: https://carbon-intensity.github.io/api-definitions/

export async function getLiveGridIntensity() {
  try {
    const res = await fetch('https://api.carbonintensity.org.uk/intensity', {
      next: { revalidate: 1800 } // Cache this for 30 minutes to be polite to the API
    });
    
    if (!res.ok) throw new Error('Failed to fetch grid data');

    const data = await res.json();
    
    // Returns something like: { forecast: 160, actual: 158, index: 'moderate' }
    return data.data[0].intensity; 
  } catch (error) {
    console.error("Grid API Error, falling back to global average", error);
    return { actual: 475, index: 'average (fallback)' };
  }
}