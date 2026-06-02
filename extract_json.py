import json
import re

with open('index.html', 'r', encoding='utf-8') as f:
    for line in f:
        if '__framer__handoverData' in line:
            # Extract JSON array
            m = re.search(r'id="__framer__handoverData">(.*?)<\/script>', line)
            if m:
                data = m.group(1)
                try:
                    parsed = json.loads(data)
                    with open('framer_data.json', 'w', encoding='utf-8') as out:
                        json.dump(parsed, out, indent=2)
                    print("Extracted framer data.")
                except Exception as e:
                    print("Error parsing JSON:", e)
