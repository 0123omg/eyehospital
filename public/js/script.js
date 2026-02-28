// --------------------
// Doctor List Function
// --------------------
function loadDoctors() {
    const doctors = [
        {
            name: "Dr. Amit Sharma",
            specialization: "LASIK & Cataract Specialist",
            experience: "15 Years"
        },
        {
            name: "Dr. Neha Patil",
            specialization: "Retina Specialist",
            experience: "10 Years"
        },
        {
            name: "Dr. Rahul Verma",
            specialization: "Glaucoma Expert",
            experience: "12 Years"
        },
        {
            name: "Dr. Sneha Kulkarni",
            specialization: "Pediatric Eye Specialist",
            experience: "8 Years"
        }
    ];

    const container = document.getElementById("doctorList");
    if (!container) return;

    doctors.forEach(doc => {
        const div = document.createElement("div");
        div.className = "doctor";
        div.innerHTML = `
            <h3>${doc.name}</h3>
            <p>${doc.specialization}</p>
            <p>Experience: ${doc.experience}</p>
        `;
        container.appendChild(div);
    });
}

// --------------------
// Appointment Submit
// --------------------
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("appointmentForm");

    if (form) {
        form.addEventListener("submit", async function (e) {
            e.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            const res = await fetch("/appointment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const message = document.getElementById("message");
            message.innerText = "Appointment Booked Successfully!";
            form.reset();
        });
    }
});