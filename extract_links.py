import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

m = re.search(r'id="__framer__handoverData">(.*?)<\/script>', content, re.DOTALL)
if m:
    data = m.group(1)
    links = set(re.findall(r'"\./[^"]*"', data))
    print("Found links:", links)
    
    hrefs = set(re.findall(r'"href":"[^"]*"', data))
    print("Found hrefs:", hrefs)
    
    # Check what projects exists
    projects = set(re.findall(r'"[^"]*project[^"]*"', data, re.IGNORECASE))
    print("Found project references:", projects)
else:
    print("No handover data found")
