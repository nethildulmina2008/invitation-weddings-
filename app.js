import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const rsvpForm = document.getElementById('rsvp-form');
const submitBtn = document.getElementById('submit-btn');
const successMessage = document.getElementById('success-message');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Disable button to prevent multiple submissions
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>යවමින් පවතී...</span>';

        const formData = new FormData(rsvpForm);
        const name = formData.get('name');
        const phone = formData.get('phone');

        try {
            // Store data in Firestore
            const docRef = await addDoc(collection(db, "rsvps"), {
                name: name,
                phone: phone,
                status: "accepted",
                submittedAt: serverTimestamp(),
                dateLabel: new Date().toLocaleDateString(),
                timeLabel: new Date().toLocaleTimeString()
            });

            console.log("Document written with ID: ", docRef.id);

            // Show success UI
            rsvpForm.classList.add('hidden');
            successMessage.classList.remove('hidden');
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

        } catch (error) {
            console.error("Error adding document: ", error);
            alert("යම් දෝෂයක් සිදු විය. කරුණාකර නැවත උත්සාහ කරන්න. (Note: Make sure your Firebase Config is correct)");
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>තහවුරු කරන්න</span><i data-lucide="send"></i>';
            lucide.createIcons(); // Re-render icon
        }
    });
}

// Optional: Add simple scroll reveal effect
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('[data-aos="fade-up"]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});
