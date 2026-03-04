import os
import re

directory = '.'
for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # Update absolute links
        content = content.replace('href="index.html#contact"', 'href="contact.html"')
        content = content.replace('href="index.html#freetrial"', 'href="free-trial.html"')
        content = content.replace('href="#contact"', 'href="contact.html"')
        content = content.replace('href="#freetrial"', 'href="free-trial.html"')

        # Add explicit interconnected links to footer
        content = content.replace('<li><a href="blog.html">Blog</a></li>', '<li><a href="blog.html">Blog</a></li>\n                        <li><a href="contact.html">Contact Us</a></li>')
        content = content.replace('<li><a href="dns-watch.html">DNS Watch</a></li>', '<li><a href="free-trial.html">Free Trial</a></li>\n                        <li><a href="dns-watch.html">DNS Watch</a></li>')

        # Clean duplicates if the script ran twice
        content = content.replace('<li><a href="contact.html">Contact Us</a></li>\n                        <li><a href="contact.html">Contact Us</a></li>', '<li><a href="contact.html">Contact Us</a></li>')
        content = content.replace('<li><a href="free-trial.html">Free Trial</a></li>\n                        <li><a href="free-trial.html">Free Trial</a></li>', '<li><a href="free-trial.html">Free Trial</a></li>')

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

print("Updated links across all HTML files.")
