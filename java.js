document.addEventListener('DOMContentLoaded', function() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-links a');

    var updateActiveNavLink = function() {
        var current = '';
        var scrollPosition = window.scrollY + 100;

        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.clientHeight;
            var sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink();
});

document.addEventListener('DOMContentLoaded', function() {
    var themeToggleBtn = document.getElementById('theme-toggle-button');
    var toggleCircle = document.querySelector('.theme-toggle-circle');
    var sunIcon = document.querySelector('.fa-sun');
    var moonIcon = document.querySelector('.fa-moon');
    var htmlElement = document.documentElement;

    var getPreferredTheme = function() {
        var savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme) return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    var setTheme = function(theme) {
        htmlElement.classList.remove('dark', 'light');
        htmlElement.classList.add(theme);
        localStorage.setItem('portfolio-theme', theme);
        
        themeToggleBtn.setAttribute('aria-pressed', theme === 'dark');
        
        if (theme === 'dark') {
            toggleCircle.classList.add('dark:translate-x-8');
            sunIcon.classList.add('dark:opacity-0', 'dark:rotate-90', 'dark:scale-0');
            moonIcon.classList.add('dark:opacity-100', 'dark:rotate-0', 'dark:scale-100');
        } else {
            toggleCircle.classList.remove('dark:translate-x-8');
            sunIcon.classList.remove('dark:opacity-0', 'dark:rotate-90', 'dark:scale-0');
            moonIcon.classList.remove('dark:opacity-100', 'dark:rotate-0', 'dark:scale-100');
        }
    };

    var preferredTheme = getPreferredTheme();
    setTheme(preferredTheme);

    themeToggleBtn.addEventListener('click', function() {
        var currentTheme = htmlElement.classList.contains('dark') ? 'dark' : 'light';
        var newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('portfolio-theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var filterButtons = document.querySelectorAll('.portfolio-filter');
    var portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            var filterValue = button.getAttribute('data-filter');
            
            filterButtons.forEach(function(btn) {
                btn.setAttribute('aria-pressed', 'false');
                btn.classList.remove('active', 'from-primary', 'to-secondary', 'text-white');
                btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border');
            });
            
            button.setAttribute('aria-pressed', 'true');
            button.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border');
            button.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
            
            portfolioItems.forEach(function(item) {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(function() {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(function() {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var carousel = document.getElementById('testimonials-carousel');
    var testimonials = document.querySelectorAll('.testimonial-card');
    var prevBtn = document.getElementById('prev-testimonial');
    var nextBtn = document.getElementById('next-testimonial');
    var indicators = document.querySelectorAll('.carousel-indicator');
    
    if (!testimonials.length) return;

    var currentIndex = 0;
    var totalTestimonials = testimonials.length;
    var cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;

    var updateCarousel = function() {
        var translateX = -currentIndex * (100 / cardsPerView);
        carousel.style.transform = 'translateX(' + translateX + '%)';
        
        indicators.forEach(function(indicator, index) {
            indicator.setAttribute('aria-selected', index === currentIndex);
            indicator.classList.toggle('bg-accent', index === currentIndex);
            indicator.classList.toggle('bg-slate-400', index !== currentIndex);
            indicator.classList.toggle('dark:bg-slate-600', index !== currentIndex);
        });
        
        updateNavigationButtons();
    }

    var updateNavigationButtons = function() {
        prevBtn.style.display = currentIndex === 0 ? 'none' : 'flex';
        nextBtn.style.display = currentIndex >= totalTestimonials - cardsPerView ? 'none' : 'flex';
    }

    var nextSlide = function() {
        if (currentIndex < totalTestimonials - cardsPerView) {
            currentIndex++;
            updateCarousel();
        }
    }

    var prevSlide = function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }

    var goToSlide = function(index) {
        currentIndex = index;
        updateCarousel();
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    indicators.forEach(function(indicator, index) {
        indicator.addEventListener('click', function() {
            goToSlide(index);
        });
    });

    var autoSlideInterval = setInterval(nextSlide, 5000);

    carousel.addEventListener('mouseenter', function() {
        clearInterval(autoSlideInterval);
    });
    
    carousel.addEventListener('mouseleave', function() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    });

    window.addEventListener('resize', function() {
        var newCardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
        if (cardsPerView !== newCardsPerView) {
            if (currentIndex > totalTestimonials - newCardsPerView) {
                currentIndex = Math.max(0, totalTestimonials - newCardsPerView);
            }
            updateCarousel();
        }
    });

    updateCarousel();
    updateNavigationButtons();
});

document.addEventListener('DOMContentLoaded', function() {
    var settingsToggle = document.getElementById('settings-toggle');
    var settingsSidebar = document.getElementById('settings-sidebar');
    var closeSettings = document.getElementById('close-settings');
    var fontOptions = document.querySelectorAll('.font-option');
    var resetSettings = document.getElementById('reset-settings');
    var themeColorsGrid = document.getElementById('theme-colors-grid');

    settingsToggle.addEventListener('click', function() {
        var isExpanded = settingsToggle.getAttribute('aria-expanded') === 'true';
        settingsToggle.setAttribute('aria-expanded', !isExpanded);
        settingsSidebar.setAttribute('aria-hidden', isExpanded);
        settingsSidebar.classList.toggle('translate-x-full');
        
        if (!isExpanded) {
            setTimeout(function() {
                settingsSidebar.focus();
            }, 300);
        }
    });

    closeSettings.addEventListener('click', function() {
        settingsToggle.setAttribute('aria-expanded', 'false');
        settingsSidebar.setAttribute('aria-hidden', 'true');
        settingsSidebar.classList.add('translate-x-full');
    });

    document.addEventListener('click', function(e) {
        if (!settingsSidebar.contains(e.target) && 
            !settingsToggle.contains(e.target) && 
            !settingsSidebar.classList.contains('translate-x-full')) {
            settingsToggle.setAttribute('aria-expanded', 'false');
            settingsSidebar.setAttribute('aria-hidden', 'true');
            settingsSidebar.classList.add('translate-x-full');
        }
    });

    var setFont = function(fontName) {
        document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
        
        if (fontName !== 'default') {
            document.body.classList.add('font-' + fontName);
        }
        
        localStorage.setItem('portfolio-font', fontName);
        
        fontOptions.forEach(function(option) {
            option.setAttribute('aria-checked', option.getAttribute('data-font') === fontName);
            option.classList.toggle('active', option.getAttribute('data-font') === fontName);
        });
    }

    fontOptions.forEach(function(option) {
        option.addEventListener('click', function() {
            var fontName = option.getAttribute('data-font');
            setFont(fontName);
        });
    });

    var savedFont = localStorage.getItem('portfolio-font');
    if (savedFont) {
        setFont(savedFont);
    } else {
        setFont('tajawal');
    }

    var themeColors = [
        { name: 'أزرق-بنفسجي', primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
        { name: 'أخضر-زيتوني', primary: '#10b981', secondary: '#059669', accent: '#047857' },
        { name: 'وردي-برتقالي', primary: '#f472b6', secondary: '#ec4899', accent: '#db2777' },
        { name: 'أصفر-ذهبي', primary: '#fbbf24', secondary: '#f59e0b', accent: '#d97706' },
        { name: 'أحمر-وردي', primary: '#ef4444', secondary: '#dc2626', accent: '#b91c1c' },
        { name: 'أزرق سماوي', primary: '#0ea5e9', secondary: '#0284c7', accent: '#0369a1' },
        { name: 'بنفسجي فاتح', primary: '#8b5cf6', secondary: '#7c3aed', accent: '#6d28d9' },
        { name: 'أزرق غامق', primary: '#1e40af', secondary: '#1e3a8a', accent: '#1c3a75' }
    ];

    themeColors.forEach(function(color, index) {
        var colorButton = document.createElement('button');
        colorButton.className = 'w-12 h-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:scale-110 transition-transform duration-300';
        colorButton.style.background = 'linear-gradient(135deg, ' + color.primary + ' 0%, ' + color.secondary + ' 50%, ' + color.accent + ' 100%)';
        colorButton.setAttribute('aria-label', 'اختيار ثيم ' + color.name);
        colorButton.setAttribute('data-color-index', index);
        
        colorButton.addEventListener('click', function() {
            document.documentElement.style.setProperty('--color-primary', color.primary);
            document.documentElement.style.setProperty('--color-secondary', color.secondary);
            document.documentElement.style.setProperty('--color-accent', color.accent);
            
            localStorage.setItem('portfolio-primary-color', color.primary);
            localStorage.setItem('portfolio-secondary-color', color.secondary);
            localStorage.setItem('portfolio-accent-color', color.accent);
        });
        
        themeColorsGrid.appendChild(colorButton);
    });

    var savedPrimary = localStorage.getItem('portfolio-primary-color');
    var savedSecondary = localStorage.getItem('portfolio-secondary-color');
    var savedAccent = localStorage.getItem('portfolio-accent-color');
    
    if (savedPrimary && savedSecondary && savedAccent) {
        document.documentElement.style.setProperty('--color-primary', savedPrimary);
        document.documentElement.style.setProperty('--color-secondary', savedSecondary);
        document.documentElement.style.setProperty('--color-accent', savedAccent);
    }

    resetSettings.addEventListener('click', function() {
        setFont('tajawal');
        
        var defaultColors = {
            primary: '#6366f1',
            secondary: '#8b5cf6',
            accent: '#a855f7'
        };
        
        document.documentElement.style.setProperty('--color-primary', defaultColors.primary);
        document.documentElement.style.setProperty('--color-secondary', defaultColors.secondary);
        document.documentElement.style.setProperty('--color-accent', defaultColors.accent);
        
        localStorage.removeItem('portfolio-font');
        localStorage.removeItem('portfolio-primary-color');
        localStorage.removeItem('portfolio-secondary-color');
        localStorage.removeItem('portfolio-accent-color');
        localStorage.removeItem('portfolio-theme');
        
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.classList.remove('dark', 'light');
        document.documentElement.classList.add(prefersDark ? 'dark' : 'light');
        
        Swal.fire({
            icon: 'success',
            title: 'تم إعادة الضبط!',
            text: 'تمت إعادة جميع الإعدادات إلى الوضع الافتراضي',
            confirmButtonText: 'حسناً'
        });
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !settingsSidebar.classList.contains('translate-x-full')) {
            settingsToggle.setAttribute('aria-expanded', 'false');
            settingsSidebar.setAttribute('aria-hidden', 'true');
            settingsSidebar.classList.add('translate-x-full');
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.remove('opacity-0', 'invisible');
            scrollToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            scrollToTopBtn.classList.remove('opacity-100', 'visible');
            scrollToTopBtn.classList.add('opacity-0', 'invisible');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var customSelects = document.querySelectorAll('.custom-select');

    customSelects.forEach(function(select) {
        var wrapper = select.parentElement;
        var options = wrapper.querySelector('.custom-options');
        var selectedText = wrapper.querySelector('.selected-text');
        var optionsList = wrapper.querySelectorAll('.custom-option');
        var icon = wrapper.querySelector('.fa-chevron-down');

        select.addEventListener('click', function(e) {
            e.stopPropagation();
            
            var isExpanded = select.getAttribute('aria-expanded') === 'true';
            select.setAttribute('aria-expanded', !isExpanded);
            
            if (!isExpanded) {
                options.classList.remove('hidden');
                icon.classList.add('-rotate-180');
            } else {
                options.classList.add('hidden');
                icon.classList.remove('-rotate-180');
            }
            
            closeOtherSelects(wrapper);
        });

        optionsList.forEach(function(option) {
            option.addEventListener('click', function() {
                selectedText.textContent = option.getAttribute('data-value');
                selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
                selectedText.classList.add('text-slate-800', 'dark:text-white');
                
                select.setAttribute('aria-expanded', 'false');
                options.classList.add('hidden');
                icon.classList.remove('-rotate-180');
            });
        });
    });

    function closeOtherSelects(currentWrapper) {
        var allSelects = document.querySelectorAll('.custom-select');
        allSelects.forEach(function(otherSelect) {
            if (otherSelect.parentElement !== currentWrapper) {
                otherSelect.setAttribute('aria-expanded', 'false');
                otherSelect.parentElement.querySelector('.custom-options').classList.add('hidden');
                otherSelect.parentElement.querySelector('.fa-chevron-down').classList.remove('-rotate-180');
            }
        });
    }

    document.addEventListener('click', function() {
        var allSelects = document.querySelectorAll('.custom-select');
        allSelects.forEach(function(select) {
            select.setAttribute('aria-expanded', 'false');
            select.parentElement.querySelector('.custom-options').classList.add('hidden');
            select.parentElement.querySelector('.fa-chevron-down').classList.remove('-rotate-180');
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var formData = {
                name: document.getElementById('full-name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                projectType: document.querySelector('.custom-select[data-name="project-type"] .selected-text').textContent,
                budget: document.querySelector('.custom-select[data-name="budget"] .selected-text').textContent,
                details: document.getElementById('project-details').value
            };
            
            console.log('Form Data:', formData);
            
            Swal.fire({
                icon: 'success',
                title: 'تم إرسال الرسالة!',
                text: 'سأرد عليك خلال 24 ساعة عمل',
                confirmButtonText: 'حسناً'
            });
            
            contactForm.reset();
            
            var allSelectedTexts = document.querySelectorAll('.custom-select .selected-text');
            allSelectedTexts.forEach(function(text) {
                if (text.textContent.includes('اختر')) {
                } else if (text.textContent.includes('المشروع')) {
                    text.textContent = 'اختر نوع المشروع';
                } else {
                    text.textContent = 'اختر الميزانية';
                }
                text.classList.add('text-slate-500', 'dark:text-slate-400');
                text.classList.remove('text-slate-800', 'dark:text-white');
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    var mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn lg:hidden w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center';
    mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-slate-600 dark:text-slate-300"></i>';
    mobileMenuBtn.setAttribute('aria-label', 'فتح قائمة التنقل');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    
    var navLinks = document.querySelector('.nav-links');
    var navContainer = document.querySelector('#header .container');
    
    if (navLinks && navContainer) {
        navContainer.insertBefore(mobileMenuBtn, navLinks);
        
        mobileMenuBtn.addEventListener('click', function() {
            var isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
            
            if (!isExpanded) {
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark text-slate-600 dark:text-slate-300"></i>';
            } else {
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-slate-600 dark:text-slate-300"></i>';
            }
        });
        
        var allNavLinks = navLinks.querySelectorAll('a');
        allNavLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-slate-600 dark:text-slate-300"></i>';
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    var allAnchorLinks = document.querySelectorAll('a[href^="#"]');
    
    allAnchorLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            
            if (href === '#' || href === '#!') return;
            
            e.preventDefault();
            
            var targetId = href.substring(1);
            var targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                var headerHeight = document.querySelector('#header').offsetHeight;
                var targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                if (window.history.pushState) {
                    window.history.pushState(null, null, href);
                }
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(function(item) {
        var viewButtons = item.querySelectorAll('a[aria-label*="معاينة"], a[aria-label*="كود"]');
        
        viewButtons.forEach(function(button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                var projectTitle = item.querySelector('h3').textContent;
                var projectDescription = item.querySelector('p').textContent;
                var projectCategory = item.getAttribute('data-category');
                var projectImage = item.querySelector('img').src;
                var techElements = item.querySelectorAll('.portfolio-item .text-xs');
                var projectTech = Array.from(techElements).map(function(tech) {
                    return tech.textContent;
                }).join(', ');
                
                Swal.fire({
                    title: projectTitle,
                    html: '<div class="text-right">' +
                          '<img src="' + projectImage + '" alt="' + projectTitle + '" class="w-full rounded-xl mb-4">' +
                          '<p class="mb-3"><strong>الفئة:</strong> ' + projectCategory + '</p>' +
                          '<p class="mb-3"><strong>التقنيات:</strong> ' + projectTech + '</p>' +
                          '<p class="mb-4">' + projectDescription + '</p>' +
                          '</div>',
                    showCancelButton: true,
                    confirmButtonText: 'فتح المشروع',
                    cancelButtonText: 'إغلاق',
                    confirmButtonColor: '#6366f1',
                    customClass: {
                        popup: 'rounded-2xl',
                        title: 'text-2xl font-bold'
                    }
                }).then(function(result) {
                    if (result.isConfirmed) {
                        window.open('#', '_blank');
                    }
                });
            });
        });
    });
});