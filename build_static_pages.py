import os
import glob
import re

root_dir = os.path.dirname(os.path.abspath(__file__))
templates_dir = os.path.join(root_dir, 'templates')
includes_dir = os.path.join(templates_dir, 'includes')

header_path = os.path.join(includes_dir, 'header.html')
footer_path = os.path.join(includes_dir, 'footer.html')

with open(header_path, 'r', encoding='utf-8') as f:
    header_raw = f.read()

with open(footer_path, 'r', encoding='utf-8') as f:
    footer_raw = f.read()

# Make asset paths relative (assets/ instead of /assets/)
# and make internal HTML links relative (index.html instead of /index.html)
def make_relative(html_str):
    # Fix /assets/ to assets/
    html_str = re.sub(r'(href|src)=["\']/assets/([^"\']+)["\']', r'\1="assets/\2"', html_str)
    # Fix root-level html links: href="/page.html" to href="page.html"
    html_str = re.sub(r'href=["\']/([a-zA-Z0-9_\-]+\.html)(#[^"\']*)?["\']', r'href="\1\2"', html_str)
    return html_str

header_template = make_relative(header_raw)
footer_template = make_relative(footer_raw)

# Also update the templates/includes/header.html and footer.html so Django also uses clean relative paths
with open(header_path, 'w', encoding='utf-8') as f:
    f.write(header_template)

with open(footer_path, 'w', encoding='utf-8') as f:
    f.write(footer_template)

print("Updated header.html and footer.html with relative paths.")

# Process all template files in templates/ (excluding base, header, footer, etc.)
exclude_files = {'base.html', 'header.html', 'footer.html'}
template_files = sorted(glob.glob(os.path.join(templates_dir, '*.html')))

count = 0
for t_path in template_files:
    fname = os.path.basename(t_path)
    if fname in exclude_files:
        continue

    with open(t_path, 'r', encoding='utf-8') as f:
        t_content = f.read()

    # Extract title
    title_match = re.search(r'\{%\s*block\s+title\s*%\}(.*?)\{%\s*endblock\s*%\}', t_content, re.DOTALL)
    if title_match:
        page_title = title_match.group(1).strip()
    else:
        page_title = "DR CAREX DIAGNOSTICS & POLYCLINIC | Advanced Diagnostics in Bengaluru"

    # Extract extra_css
    css_match = re.search(r'\{%\s*block\s+extra_css\s*%\}(.*?)\{%\s*endblock\s*%\}', t_content, re.DOTALL)
    extra_css = css_match.group(1).strip() if css_match else ""

    # Extract extra_js
    js_match = re.search(r'\{%\s*block\s+extra_js\s*%\}(.*?)\{%\s*endblock\s*%\}', t_content, re.DOTALL)
    extra_js = js_match.group(1).strip() if js_match else ""

    # Extract content
    content_match = re.search(r'\{%\s*block\s+content\s*%\}(.*?)\{%\s*endblock\s*%\}', t_content, re.DOTALL)
    if content_match:
        body_content = content_match.group(1).strip()
    else:
        # If no block content, take content as-is removing extends/load static
        body_content = t_content
        body_content = re.sub(r'\{%\s*extends\s+.*?%\}', '', body_content)
        body_content = re.sub(r'\{%\s*load\s+.*?%\}', '', body_content)
        body_content = body_content.strip()

    body_content = make_relative(body_content)

    # Render header for this page
    # Replace title block
    page_header = re.sub(
        r'\{%\s*block\s+title\s*%\}.*?\{%\s*endblock\s*%\}',
        page_title,
        header_template
    )
    # Replace extra_css block
    page_header = re.sub(
        r'\{%\s*block\s+extra_css\s*%\}.*?\{%\s*endblock\s*%\}',
        extra_css,
        page_header
    )

    # Set active navbar item per page
    page_header = page_header.replace('class="nav-item-link active"', 'class="nav-item-link"')
    page_header = page_header.replace('class="dropdown-toggle nav-item-link active"', 'class="dropdown-toggle nav-item-link"')

    about_pages = {'about-us.html', 'why-us.html', 'testimonials.html', 'faqs.html'}
    service_pages = {
        'tests-services.html', 'diagnostic-laboratory.html', 'general-opd.html',
        'ultrasound-scanning.html', 'home-sample-collection.html', 'ecg-cardiovascular.html',
        'health-packages.html', 'tests-single-test.html', 'tests-prepare-test.html',
        'tests-accreditation.html', 'tests-billing.html', 'supplies.html', 'supplies-single.html'
    }
    blog_pages = {'blog.html', 'blog-single-post.html'}

    if fname == 'index.html':
        page_header = page_header.replace('href="index.html" class="nav-item-link"', 'href="index.html" class="nav-item-link active"')
    elif fname == 'contact-us.html':
        page_header = page_header.replace('href="contact-us.html" class="nav-item-link"', 'href="contact-us.html" class="nav-item-link active"')
    elif fname == 'team.html':
        page_header = page_header.replace('href="team.html" class="nav-item-link"', 'href="team.html" class="nav-item-link active"')
    elif fname == 'tests-book-visit.html':
        page_header = page_header.replace('href="tests-book-visit.html" class="nav-item-link"', 'href="tests-book-visit.html" class="nav-item-link active"')
    elif fname in blog_pages:
        page_header = page_header.replace('href="blog.html" class="nav-item-link"', 'href="blog.html" class="nav-item-link active"')
    elif fname in about_pages:
        page_header = page_header.replace('href="about-us.html" data-toggle="dropdown" class="dropdown-toggle nav-item-link"', 'href="about-us.html" data-toggle="dropdown" class="dropdown-toggle nav-item-link active"')
    elif fname in service_pages:
        page_header = page_header.replace('href="tests-services.html" data-toggle="dropdown" class="dropdown-toggle nav-item-link"', 'href="tests-services.html" data-toggle="dropdown" class="dropdown-toggle nav-item-link active"')

    # Render footer for this page
    page_footer = re.sub(
        r'\{%\s*block\s+extra_js\s*%\}.*?\{%\s*endblock\s*%\}',
        extra_js,
        footer_template
    )

    full_page_html = f"{page_header}\n{body_content}\n{page_footer}\n"

    # Save to root directory
    dest_path = os.path.join(root_dir, fname)
    with open(dest_path, 'w', encoding='utf-8') as f:
        f.write(full_page_html)

    count += 1
    print(f"Generated root HTML: {fname} (size: {len(full_page_html)} bytes)")

print(f"\nSuccessfully generated {count} complete HTML pages in {root_dir}!")
