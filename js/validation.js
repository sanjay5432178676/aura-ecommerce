/**
 * Contact form jQuery validation.
 * Validates fields on submit and displays inline errors.
 */

$(document).ready(function() {
    $(document).on('submit', '#contact-form', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const $name = $('#contact-name');
        const $email = $('#contact-email');
        const $subject = $('#contact-subject');
        const $message = $('#contact-message');
        
        // Clear previous validations
        $('.form-group').removeClass('has-error');
        $('.error-msg').remove();
        
        function addError($element, msg) {
            $element.closest('.form-group').addClass('has-error');
            $element.after(`<span class="error-msg"><i data-lucide="alert-circle" style="width: 13px; height: 13px;"></i> ${msg}</span>`);
            isValid = false;
        }
        
        // Name check
        const nameVal = $name.val().trim();
        if (!nameVal) {
            addError($name, 'Please enter your name.');
        } else if (nameVal.length < 3) {
            addError($name, 'Name must be at least 3 characters.');
        } else if (!/^[a-zA-Z\s]+$/.test(nameVal)) {
            addError($name, 'Name can only contain letters.');
        }
        
        // Email check
        const emailVal = $email.val().trim();
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailVal) {
            addError($email, 'Please enter your email.');
        } else if (!emailRegex.test(emailVal)) {
            addError($email, 'Please enter a valid email address.');
        }
        
        // Subject check
        const subjectVal = $subject.val().trim();
        if (!subjectVal) {
            addError($subject, 'Please enter a subject.');
        } else if (subjectVal.length < 4) {
            addError($subject, 'Subject is too short.');
        }
        
        // Message check
        const messageVal = $message.val().trim();
        if (!messageVal) {
            addError($message, 'Please write a message.');
        } else if (messageVal.length < 10) {
            addError($message, 'Message should be at least 10 characters.');
        }
        
        // Render dynamic icons if added
        if (window.lucide) {
            window.lucide.createIcons();
        }
        
        // Success rendering
        if (isValid) {
            // Save message to localStorage
            const messages = JSON.parse(localStorage.getItem('aura_messages')) || [];
            const newMessage = {
                id: 'MSG-' + Math.floor(100000 + Math.random() * 900000),
                name: nameVal,
                email: emailVal,
                subject: subjectVal,
                text: messageVal,
                date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
            };
            messages.unshift(newMessage);
            localStorage.setItem('aura_messages', JSON.stringify(messages));

            const $panel = $('.contact-form-panel');
            $panel.fadeOut(300, function() {
                const messageHTML = `
                    <div class="confirmation-card" style="margin: 0; padding: 40px; border: 1px solid var(--color-border); background-color: var(--bg-white); text-align: center;">
                        <div class="success-icon-wrapper" style="width: 48px; height: 48px; margin-bottom: 20px;">
                            <i data-lucide="check" style="width: 20px; height: 20px; stroke-width: 2.5;"></i>
                        </div>
                        <h3 style="font-size: 20px; font-weight: 500; margin-bottom: 8px;">Message Sent</h3>
                        <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 24px;">Thank you, ${nameVal}. We have received your inquiry and will follow up shortly.</p>
                        <button class="btn btn-primary" onclick="window.location.hash = '#home'">Back to Shop</button>
                    </div>
                `;
                $panel.html(messageHTML).fadeIn(300);
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            });
        }
    });
    
    // Clear errors when typing
    $(document).on('input', '#contact-form input, #contact-form textarea', function() {
        const $group = $(this).closest('.form-group');
        if ($group.hasClass('has-error')) {
            $group.removeClass('has-error');
            $group.find('.error-msg').fadeOut(150, function() {
                $(this).remove();
            });
        }
    });
});
