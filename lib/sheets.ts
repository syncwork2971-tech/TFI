export async function appendToSheet(data: Record<string, unknown>) {
  if (!process.env.GOOGLE_SCRIPT_URL || process.env.GOOGLE_SCRIPT_URL.includes('placeholder')) {
    console.log('Google Sheets skipped: URL not configured', data)
    return
  }

  try {
    const response = await fetch(process.env.GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const text = await response.text()
      console.error(`Google Sheets HTTP error ${response.status}: ${text.slice(0, 500)}`)
    }
  } catch (err) {
    console.error('Google Sheets append failed:', err)
    // Never throw — sheet failure must not break payment flow
  }
}
