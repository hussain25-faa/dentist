/**
 * SMILE CARE - Modern Premium Dental Clinic
 * Core Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar on Scroll
  const navbar = document.querySelector('.site-navbar');
  const backToTopBtn = document.querySelector('.float-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
      backToTopBtn?.classList.add('show');
    } else {
      navbar?.classList.remove('scrolled');
      backToTopBtn?.classList.remove('show');
    }
  });

  // Back to top click
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 2. Initialize Hero Swiper Slider (if present)
  if (document.querySelector('.hero-slider')) {
    new Swiper('.hero-slider', {
      loop: true,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      speed: 1000,
      autoplay: {
        delay: 6000,
        disableOnInteraction: false
      },
      pagination: {
        el: '.hero-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.hero-next',
        prevEl: '.hero-prev'
      }
    });
  }

  // 3. Testimonial Swiper Slider
  if (document.querySelector('.testimonials-slider')) {
    new Swiper('.testimonials-slider', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      pagination: {
        el: '.testimonial-pagination',
        clickable: true
      },
      breakpoints: {
        768: {
          slidesPerView: 2
        },
        1024: {
          slidesPerView: 3
        }
      }
    });
  }

  // 4. Interactive Before & After Slider
  const baRangeInput = document.querySelector('.ba-range-input');
  const afterWrap = document.querySelector('.after-img-wrap');
  const sliderHandle = document.querySelector('.ba-slider-handle');

  if (baRangeInput && afterWrap && sliderHandle) {
    const updateBeforeAfter = (val) => {
      afterWrap.style.width = `${val}%`;
      sliderHandle.style.left = `${val}%`;
    };

    baRangeInput.addEventListener('input', (e) => {
      updateBeforeAfter(e.target.value);
    });
  }

  // 5. Services & Doctors Filter Tabs
  const filterBtns = document.querySelectorAll('.service-filter-btn');
  const filterCards = document.querySelectorAll('[data-category]');

  if (filterBtns.length > 0 && filterCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');

        filterCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category').includes(category)) {
            card.closest('.filter-item').style.display = 'block';
            card.classList.add('animate__fadeIn');
          } else {
            card.closest('.filter-item').style.display = 'none';
          }
        });
      });
    });
  }

  // 6. Time Slot Buttons
  const timeSlotBtns = document.querySelectorAll('.time-slot-btn');
  const selectedTimeInput = document.getElementById('selectedTimeSlot');

  timeSlotBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      timeSlotBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (selectedTimeInput) {
        selectedTimeInput.value = btn.innerText.trim();
      }
    });
  });

  // 7. Dynamic Appointment Modal Trigger (from any page)
  const appointmentModal = document.getElementById('appointmentModal');
  const modalDoctorSelect = document.getElementById('modalDoctorSelect');
  const modalServiceSelect = document.getElementById('modalServiceSelect');

  document.querySelectorAll('[data-bs-target="#appointmentModal"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const preferredDoctor = btn.getAttribute('data-doctor');
      const preferredService = btn.getAttribute('data-service');

      if (preferredDoctor && modalDoctorSelect) {
        modalDoctorSelect.value = preferredDoctor;
      }
      if (preferredService && modalServiceSelect) {
        modalServiceSelect.value = preferredService;
      }
    });
  });

  // 8. Appointment Form Submissions (Interactive Confirmation)
  const bookingForms = document.querySelectorAll('.appointment-form');

  bookingForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect data
      const name = form.querySelector('[name="patient_name"]')?.value || 'Valued Patient';
      const doctor = form.querySelector('[name="doctor_choice"]')?.value || 'Senior Dental Specialist';
      const date = form.querySelector('[name="preferred_date"]')?.value || 'Next Available Date';

      // Hide modal if opened
      const bsModal = bootstrap.Modal.getInstance(appointmentModal);
      if (bsModal) {
        bsModal.hide();
      }

      // Show alert or trigger SweetAlert / Success Modal
      const confirmationModalEl = document.getElementById('successConfirmationModal');
      if (confirmationModalEl) {
        document.getElementById('confPatientName').innerText = name;
        document.getElementById('confDoctorName').innerText = doctor;
        document.getElementById('confDate').innerText = date;
        const confModal = new bootstrap.Modal(confirmationModalEl);
        confModal.show();
      } else {
        alert(`Thank you, ${name}! Your dental appointment request with ${doctor} on ${date} has been confirmed. Our clinic coordinator will contact you shortly.`);
      }

      form.reset();
    });
  });

  // 9. Quick Booking Bar Submission (on index.html)
  const quickBookingForm = document.getElementById('quickBookingBarForm');
  if (quickBookingForm) {
    quickBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const doctor = quickBookingForm.querySelector('[name="quick_doctor"]')?.value || '';
      const service = quickBookingForm.querySelector('[name="quick_service"]')?.value || '';
      const date = quickBookingForm.querySelector('[name="quick_date"]')?.value || '';

      // Open universal modal and pre-fill
      if (modalDoctorSelect && doctor) modalDoctorSelect.value = doctor;
      if (modalServiceSelect && service) modalServiceSelect.value = service;
      const modalDate = document.getElementById('modalDateSelect');
      if (modalDate && date) modalDate.value = date;

      const bsModal = new bootstrap.Modal(appointmentModal);
      bsModal.show();
    });
  }

  // 10. Contact Us Form (contact.html)
  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const patientName = document.getElementById('contactFullName')?.value || 'Patient';
      alert(`Thank you, ${patientName}! Your message has been sent to Smile Care Dental Clinic. We will respond within 2 business hours.`);
      contactPageForm.reset();
    });
  }

  // 11. Newsletter Form
  const newsletterForms = document.querySelectorAll('.footer-newsletter');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to Smile Care Oral Health tips and exclusive member offers!');
      form.reset();
    });
  });
});
