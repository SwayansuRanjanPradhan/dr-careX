from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('index.html', views.index, name='index_html'),
    
    path('about-us/', views.about_us, name='about_us'),
    path('about-us.html', views.about_us, name='about_us_html'),
    
    path('blog/', views.blog, name='blog'),
    path('blog.html', views.blog, name='blog_html'),
    
    path('blog-single-post/', views.blog_single_post, name='blog_single_post'),
    path('blog-single-post.html', views.blog_single_post, name='blog_single_post_html'),
    
    path('careers/', views.careers, name='careers'),
    path('careers.html', views.careers, name='careers_html'),
    
    path('contact-us/', views.contact_us, name='contact_us'),
    path('contact-us.html', views.contact_us, name='contact_us_html'),
    
    path('faqs/', views.faqs, name='faqs'),
    path('faqs.html', views.faqs, name='faqs_html'),
    
    path('find-lab/', views.find_lab, name='find_lab'),
    path('find-lab.html', views.find_lab, name='find_lab_html'),
    
    path('provider-login/', views.provider_login, name='provider_login'),
    path('provider-login.html', views.provider_login, name='provider_login_html'),
    
    path('research-grid/', views.research_grid, name='research_grid'),
    path('research-grid.html', views.research_grid, name='research_grid_html'),
    
    path('research-modern/', views.research_modern, name='research_modern'),
    path('research-modern.html', views.research_modern, name='research_modern_html'),
    
    path('research-single/', views.research_single, name='research_single'),
    path('research-single.html', views.research_single, name='research_single_html'),
    
    path('shopping-cart/', views.shopping_cart, name='shopping_cart'),
    path('shopping-cart.html', views.shopping_cart, name='shopping_cart_html'),
    
    path('supplies/', views.supplies, name='supplies'),
    path('supplies.html', views.supplies, name='supplies_html'),
    
    path('supplies-single/', views.supplies_single, name='supplies_single'),
    path('supplies-single.html', views.supplies_single, name='supplies_single_html'),
    
    path('team/', views.team, name='team'),
    path('team.html', views.team, name='team_html'),
    
    path('testimonials/', views.testimonials, name='testimonials'),
    path('testimonials.html', views.testimonials, name='testimonials_html'),
    
    path('tests-accreditation/', views.tests_accreditation, name='tests_accreditation'),
    path('tests-accreditation.html', views.tests_accreditation, name='tests_accreditation_html'),
    
    path('tests-billing/', views.tests_billing, name='tests_billing'),
    path('tests-billing.html', views.tests_billing, name='tests_billing_html'),
    
    path('tests-book-visit/', views.tests_book_visit, name='tests_book_visit'),
    path('tests-book-visit.html', views.tests_book_visit, name='tests_book_visit_html'),
    
    path('tests-prepare-test/', views.tests_prepare_test, name='tests_prepare_test'),
    path('tests-prepare-test.html', views.tests_prepare_test, name='tests_prepare_test_html'),
    
    path('tests-provider-registration/', views.tests_provider_registration, name='tests_provider_registration'),
    path('tests-provider-registration.html', views.tests_provider_registration, name='tests_provider_registration_html'),
    
    path('tests-services/', views.tests_services, name='tests_services'),
    path('tests-services.html', views.tests_services, name='tests_services_html'),
    
    path('tests-single-test/', views.tests_single_test, name='tests_single_test'),
    path('tests-single-test.html', views.tests_single_test, name='tests_single_test_html'),
    
    path('why-us/', views.why_us, name='why_us'),
    path('why-us.html', views.why_us, name='why_us_html'),
    
    path('diagnostic-laboratory/', views.diagnostic_laboratory, name='diagnostic_laboratory'),
    path('diagnostic-laboratory.html', views.diagnostic_laboratory, name='diagnostic_laboratory_html'),
    
    path('general-opd/', views.general_opd, name='general_opd'),
    path('general-opd.html', views.general_opd, name='general_opd_html'),
    
    path('ultrasound-scanning/', views.ultrasound_scanning, name='ultrasound_scanning'),
    path('ultrasound-scanning.html', views.ultrasound_scanning, name='ultrasound_scanning_html'),
    
    path('home-sample-collection/', views.home_sample_collection, name='home_sample_collection'),
    path('home-sample-collection.html', views.home_sample_collection, name='home_sample_collection_html'),
    
    path('ecg-cardiovascular/', views.ecg_cardiovascular, name='ecg_cardiovascular'),
    path('ecg-cardiovascular.html', views.ecg_cardiovascular, name='ecg_cardiovascular_html'),
    
    path('health-packages/', views.health_packages, name='health_packages'),
    path('health-packages.html', views.health_packages, name='health_packages_html'),
    
    # Catch-all for any other .html page
    path('<path:page_name>', views.dynamic_page, name='dynamic_page'),
]
