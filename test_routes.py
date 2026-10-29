import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'provetta_project.settings')
django.setup()

from django.test import Client

client = Client()

test_urls = [
    '/',
    '/index.html',
    '/about-us/',
    '/about-us.html',
    '/contact-us/',
    '/contact-us.html',
    '/tests-services/',
    '/tests-single-test/',
    '/diagnostic-laboratory/',
    '/diagnostic-laboratory.html',
    '/general-opd/',
    '/general-opd.html',
    '/ultrasound-scanning/',
    '/ultrasound-scanning.html',
    '/home-sample-collection/',
    '/home-sample-collection.html',
    '/ecg-cardiovascular/',
    '/ecg-cardiovascular.html',
    '/health-packages/',
    '/health-packages.html',
    '/blog/',
    '/team/',
]

print("Testing Django routes...")
all_passed = True
for url in test_urls:
    res = client.get(url)
    has_header = b'<header class="header' in res.content
    has_footer = b'<footer class="footer"' in res.content
    passed = (res.status_code == 200 and has_header and has_footer)
    status_str = "PASS" if passed else "FAIL"
    print(f"[{status_str}] {url} -> status={res.status_code}, header={has_header}, footer={has_footer}")
    if not passed:
        all_passed = False

if all_passed:
    print("\nALL ROUTES PASSED! Shared header and footer render seamlessly on every page.")
else:
    print("\nSome routes failed.")
