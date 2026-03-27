// WhatsApp Form Submission
document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let name = document.getElementById('name').value;
    let message = document.getElementById('message').value;
    let phoneNumber = "9198XXXXXXXX"; // Yahan apna WhatsApp number 91 ke saath likho

    let url = `https://wa.me/${phoneNumber}?text=` 
              + "Name: " + name + "%0a" 
              + "Message: " + message;

    window.open(url, '_blank').focus();
});

// Simple Scroll Animation Focus
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
});

document.querySelectorAll('section').forEach(section => observer.observe(section));