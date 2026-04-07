//  array untuk menyimpan data peserta
const participants = [];

const form             = document.getElementById("registration-form");
const nameInput        = document.getElementById("name");
const emailInput       = document.getElementById("email");
const levelSelect      = document.getElementById("level");
const waCheckbox       = document.getElementById("join-wa");
const participantsList = document.getElementById("participants-list");
const errorEl          = document.getElementById("error-message");
const successEl        = document.getElementById("success-message");
const countBadge       = document.getElementById("participant-count");
const emptyMessage     = document.getElementById("empty-message");

// Fungsi format waktu HH:MM
function formatTime(date) {
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
}

// Fungsi render
function renderParticipants() {
    participantsList.innerHTML = "";

    // Tampilkan pesan kosong
    emptyMessage.style.display = participants.length === 0 ? "block" : "none";

    // Update badge counter
    countBadge.textContent = participants.length;

    for (const p of participants) {
        const li = document.createElement("li");

        // Sisi kiri: nama + level tag + ikon WA
        const leftSpan = document.createElement("span");
        leftSpan.innerHTML = `
            ${p.name}
            <span class="level-tag ${p.level.toLowerCase()}">${p.level}</span>
            ${p.joinWA ? " 💬" : ""}
        `;

        // Sisi kanan: waktu daftar
        const timeSpan = document.createElement("span");
        timeSpan.className = "timestamp";
        timeSpan.textContent = p.registeredAt;

        li.appendChild(leftSpan);
        li.appendChild(timeSpan);
        participantsList.appendChild(li);
    }
}

//Tambah peserta baru ke array lalu render ulang
function addParticipant(participant) {
    participants.push(participant);
    renderParticipants();
}

//Event Listener: submit form
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name   = nameInput.value.trim();
    const email  = emailInput.value.trim();
    const level  = levelSelect.value;
    const joinWA = waCheckbox.checked;

    // Validasi field wajib
    if (!name || !email) {
        errorEl.textContent = "Name and email are required.";
        successEl.textContent = "";
        return;
    }

    // Validasi format email
    if (!email.includes("@")) {
        errorEl.textContent = "Please enter a valid email address.";
        successEl.textContent = "";
        return;
    }

    // Validasi duplikat email (case-insensitive)
    const isDuplicate = participants.some(
        (p) => p.email.toLowerCase() === email.toLowerCase()
    );
    if (isDuplicate) {
        errorEl.textContent = "This email has already been registered.";
        successEl.textContent = "";
        return;
    }

    errorEl.textContent = "";

    const registeredAt = formatTime(new Date());
    addParticipant({ name, email, level, joinWA, registeredAt });

    form.reset();

    successEl.textContent = `✓ ${name} successfully registered!`;
    setTimeout(() => { successEl.textContent = ""; }, 3000);
});

// Render awal
renderParticipants();
