// DOM Elements
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const requestTowBtn = document.getElementById('request-tow');
const scheduleTowBtn = document.getElementById('schedule-tow');
const requestForm = document.getElementById('request-form');
const cancelRequestBtn = document.getElementById('cancel-request');
const loginBtn = document.querySelector('.btn-login');
const signupBtn = document.querySelector('.btn-signup');
const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const showSignupBtn = document.getElementById('show-signup');
const showLoginBtn = document.getElementById('show-login');
const emergencyBtn = document.getElementById('emergency-button');
const emergencyModal = document.getElementById('emergency-modal');
const emergencyChatBtn = document.querySelector('.emergency-chat');
const chatContainer = document.getElementById('chat-container');
const minimizeChatBtn = document.getElementById('minimize-chat');
const closeChatBtn = document.getElementById('close-chat');
const sendMessageBtn = document.getElementById('send-message');
const chatMessageInput = document.getElementById('chat-message-input');
const chatMessages = document.getElementById('chat-messages');
const photoUpload = document.getElementById('photo-upload');
const uploadPreview = document.getElementById('upload-preview');
const useLocationBtn = document.querySelector('.btn-location');
const towRequestForm = document.getElementById('tow-request-form');
const writeReviewBtn = document.getElementById('write-review');

// Mobile Menu Toggle
if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Request Tow Form
if (requestTowBtn) {
    requestTowBtn.addEventListener('click', () => {
        requestForm.style.display = 'block';
    });
}

if (scheduleTowBtn) {
    scheduleTowBtn.addEventListener('click', () => {
        requestForm.style.display = 'block';
        // Add scheduling option
        const formContainer = document.querySelector('.form-container');
        if (!document.getElementById('schedule-date')) {
            const scheduleGroup = document.createElement('div');
            scheduleGroup.className = 'form-group';
            scheduleGroup.innerHTML = `
                <label for="schedule-date">Schedule Date & Time</label>
                <input type="datetime-local" id="schedule-date" required>
            `;
            formContainer.insertBefore(scheduleGroup, formContainer.querySelector('button').parentNode);
        }
    });
}

if (cancelRequestBtn) {
    cancelRequestBtn.addEventListener('click', () => {
        requestForm.style.display = 'none';
        // Remove scheduling option if it exists
        const scheduleDate = document.getElementById('schedule-date');
        if (scheduleDate) {
            scheduleDate.parentNode.remove();
        }
    });
}

// Modal Handling
if (loginBtn) {
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'block';
    });
}

if (signupBtn) {
    signupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.style.display = 'block';
    });
}

if (closeModalBtns) {
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
            emergencyModal.style.display = 'none';
        });
    });
}

if (showSignupBtn) {
    showSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none';
        signupModal.style.display = 'block';
    });
}

if (showLoginBtn) {
    showLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.style.display = 'none';
        loginModal.style.display = 'block';
    });
}

// Emergency Support
if (emergencyBtn) {
    emergencyBtn.addEventListener('click', () => {
        emergencyModal.style.display = 'block';
    });
}

if (emergencyChatBtn) {
    emergencyChatBtn.addEventListener('click', () => {
        emergencyModal.style.display = 'none';
        chatContainer.style.display = 'flex';
    });
}

if (minimizeChatBtn) {
    minimizeChatBtn.addEventListener('click', () => {
        chatContainer.style.display = 'none';
        emergencyBtn.style.display = 'flex';
    });
}

if (closeChatBtn) {
    closeChatBtn.addEventListener('click', () => {
        chatContainer.style.display = 'none';
    });
}

// Chat Functionality
if (sendMessageBtn && chatMessageInput && chatMessages) {
    sendMessageBtn.addEventListener('click', sendMessage);
    chatMessageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    function sendMessage() {
        const message = chatMessageInput.value.trim();
        if (message) {
            // Add user message
            const userMessageElement = document.createElement('div');
            userMessageElement.className = 'message user-message';
            userMessageElement.innerHTML = `
                <p>${message}</p>
                <span class="message-time">Just now</span>
            `;
            chatMessages.appendChild(userMessageElement);
            
            // Clear input
            chatMessageInput.value = '';
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Simulate support response after delay
            setTimeout(() => {
                const supportMessageElement = document.createElement('div');
                supportMessageElement.className = 'message support-message';
                supportMessageElement.innerHTML = `
                    <p>Thank you for your message. Our support team will assist you shortly.</p>
                    <span class="message-time">Just now</span>
                `;
                chatMessages.appendChild(supportMessageElement);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    }
}

// Photo Upload Preview
if (photoUpload && uploadPreview) {
    photoUpload.addEventListener('change', function() {
        uploadPreview.innerHTML = '';
        
        for (const file of this.files) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const previewElement = document.createElement('div');
                
                if (file.type.startsWith('image/')) {
                    previewElement.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                } else if (file.type.startsWith('video/')) {
                    previewElement.innerHTML = `<video src="${e.target.result}" controls></video>`;
                }
                
                uploadPreview.appendChild(previewElement);
            };
            
            reader.readAsDataURL(file);
        }
    });
}

// Geolocation
if (useLocationBtn) {
    useLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Here you would typically use a reverse geocoding API to get the address
                    // For demo purposes, we'll just show the coordinates
                    document.getElementById('location').value = `Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`;
                },
                (error) => {
                    console.error('Error getting location:', error);
                    alert('Unable to retrieve your location. Please enter it manually.');
                }
            );
        } else {
            alert('Geolocation is not supported by your browser. Please enter your location manually.');
        }
    });
}

// Form Submissions
if (towRequestForm) {
    towRequestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Here you would typically send the form data to your backend
        // For demo purposes, we'll just show a success message
        alert('Your tow request has been submitted successfully! A driver will be assigned shortly.');
        requestForm.style.display = 'none';
    });
}

// Login Form
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Here you would typically authenticate the user
        // For demo purposes, we'll just show a success message
        alert('Login successful!');
        loginModal.style.display = 'none';
    });
}

// Signup Form
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate password match
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        // Here you would typically register the user
        // For demo purposes, we'll just show a success message
        alert('Registration successful! You can now log in.');
        signupModal.style.display = 'none';
    });
}

// Contact Form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Here you would typically send the message to your backend
        // For demo purposes, we'll just show a success message
        alert('Your message has been sent successfully! We will get back to you soon.');
        contactForm.reset();
    });
}

// Write Review
if (writeReviewBtn) {
    writeReviewBtn.addEventListener('click', () => {
        // For demo purposes, we'll just show a prompt
        alert('Feature coming soon! You will be able to write reviews for towing services you have used.');
    });
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (e.target === signupModal) {
        signupModal.style.display = 'none';
    }
    if (e.target === emergencyModal) {
        emergencyModal.style.display = 'none';
    }
    if (e.target === requestForm) {
        requestForm.style.display = 'none';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenu.classList.remove('active');
                }
            }
        }
    });
});