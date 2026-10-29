from django.shortcuts import render
from django.http import Http404
from django.template.exceptions import TemplateDoesNotExist

def index(request):
    return render(request, 'index.html')

def about_us(request):
    return render(request, 'about-us.html')

def blog(request):
    return render(request, 'blog.html')

def blog_single_post(request):
    return render(request, 'blog-single-post.html')

def careers(request):
    return render(request, 'careers.html')

def contact_us(request):
    return render(request, 'contact-us.html')

def faqs(request):
    return render(request, 'faqs.html')

def find_lab(request):
    return render(request, 'find-lab.html')

def provider_login(request):
    return render(request, 'provider-login.html')

def research_grid(request):
    return render(request, 'research-grid.html')

def research_modern(request):
    return render(request, 'research-modern.html')

def research_single(request):
    return render(request, 'research-single.html')

def shopping_cart(request):
    return render(request, 'shopping-cart.html')

def supplies(request):
    return render(request, 'supplies.html')

def supplies_single(request):
    return render(request, 'supplies-single.html')

def team(request):
    return render(request, 'team.html')

def testimonials(request):
    return render(request, 'testimonials.html')

def tests_accreditation(request):
    return render(request, 'tests-accreditation.html')

def tests_billing(request):
    return render(request, 'tests-billing.html')

def tests_book_visit(request):
    return render(request, 'tests-book-visit.html')

def tests_prepare_test(request):
    return render(request, 'tests-prepare-test.html')

def tests_provider_registration(request):
    return render(request, 'tests-provider-registration.html')

def tests_services(request):
    return render(request, 'tests-services.html')

def tests_single_test(request):
    return render(request, 'tests-single-test.html')

def why_us(request):
    return render(request, 'why-us.html')

def diagnostic_laboratory(request):
    return render(request, 'diagnostic-laboratory.html')

def general_opd(request):
    return render(request, 'general-opd.html')

def ultrasound_scanning(request):
    return render(request, 'ultrasound-scanning.html')

def home_sample_collection(request):
    return render(request, 'home-sample-collection.html')

def ecg_cardiovascular(request):
    return render(request, 'ecg-cardiovascular.html')

def health_packages(request):
    return render(request, 'health-packages.html')

def dynamic_page(request, page_name):
    """
    Renders any template matching <page_name>.html or <page_name>
    so that legacy template links work seamlessly without 404s.
    """
    clean_name = page_name if page_name.endswith('.html') else f"{page_name}.html"
    try:
        return render(request, clean_name)
    except TemplateDoesNotExist:
        raise Http404(f"Page '{clean_name}' not found.")
