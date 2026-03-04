import os
import re

directory = '.'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # Footer 
        content = re.sub(r'Dallas TX,\s*Nagpur,\s*Bhopal,\s*Jabalpur', 'Dallas TX, South Mumbai, Sangli, Chennai', content)
        
        # Contact page descriptions
        content = re.sub(r'Nagpur,\s*Bhopal,\s*and\s*Jabalpur', 'South Mumbai, Sangli, and Chennai', content)
        content = re.sub(r'Nagpur,\s*Bhopal,\s*Jabalpur', 'South Mumbai, Sangli, Chennai', content)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

print("Successfully replaced locations globally.")
