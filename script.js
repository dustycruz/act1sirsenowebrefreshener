const changeTextBtn = document.getElementById('changeTextBtn');
const message = document.getElementById('message');

changeTextBtn.addEventListener('click', function() {
    message.textContent = 'Hello JavaScript!';
    message.style.color = '#667eea';
});

// ============================================
// FEATURE 2: COUNTER
// ============================================
const incrementBtn = document.getElementById('incrementBtn');
const counter = document.getElementById('counter');
let count = 0;

incrementBtn.addEventListener('click', function() {
    count++;
    counter.textContent = count;
    counter.style.color = '#764ba2';
    counter.style.fontWeight = 'bold';
});

// ============================================
// FEATURE 3: FORM VALIDATION
// ============================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(event) {
    // Prevent form from submitting the traditional way
    event.preventDefault();

    // Get form input values and trim whitespace
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    // Clear previous messages
    formMessage.textContent = '';
    formMessage.classList.remove('error', 'success');

    // VALIDATION: Check if fields are empty
    if (name === '' || email === '') {
        formMessage.textContent = '❌ Error: Please fill in all fields!';
        formMessage.classList.add('error');
    }
    // VALIDATION: Check if email format is valid
    else if (!isValidEmail(email)) {
        formMessage.textContent = '❌ Error: Please enter a valid email address!';
        formMessage.classList.add('error');
    }
    // SUCCESS: All fields are valid
    else {
        formMessage.textContent = `✓ Success! Thank you, ${name}. Your message has been received!`;
        formMessage.classList.add('success');

        // Clear form fields after successful submission
        contactForm.reset();

        // Clear success message after 5 seconds
        setTimeout(function() {
            formMessage.textContent = '';
            formMessage.classList.remove('success');
        }, 5000);
    }
});

// ============================================
// EMAIL VALIDATION HELPER FUNCTION
// ============================================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// BONUS: Real-time Email Validation
// ============================================
const emailInput = document.getElementById('email');

emailInput.addEventListener('blur', function() {
    if (this.value !== '' && !isValidEmail(this.value)) {
        this.style.borderColor = '#c33';
    } else {
        this.style.borderColor = '#ddd';
    }
});

// Console confirmation
console.log('✓ JavaScript loaded successfully!');