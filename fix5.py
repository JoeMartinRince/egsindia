import os

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

target = '</body>'
replacement = '    <script src="./inject-projects.cjs"></script>\n</body>'

if target in content:
    new_content = content.replace(target, replacement)
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Injected script tag successfully.")
else:
    print("Could not find </body> in index.html.")
