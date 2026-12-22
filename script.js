
const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const suggestions = document.getElementById("suggestions");
const togglePassword = document.getElementById("togglePassword");
const generatePassword = document.getElementById("generatePassword");
const copyPassword = document.getElementById("copyPassword");
const status = document.getElementById("status");

// Common passwords and predictable patterns
const commonPasswords = [
    "password", "password123", "123456",
    "123456789", "qwerty", "admin",
    "letmein", "welcome", "iloveyou",
    "abc123", "12345678", "password1"
];

// Analyze password strength
function analyzePassword() {
    const value = password.value;

    const checks = {
        length: value.length >= 12,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9\s]/.test(value)
    };

    let score = 0;
    const feedback = [];

    Object.keys(checks).forEach(key => {
        document.getElementById(key)
            .classList.toggle("valid", checks[key]);

        if (checks[key]) score++;
    });

    if (!value) {
        strengthBar.style.width = "0%";
        strengthText.textContent =
            "Password strength: Not evaluated";
        strengthText.style.color = "#94a3b8";
        suggestions.textContent =
            "Enter a password to receive suggestions.";
        return;
    }

    if (!checks.length)
        feedback.push("Use at least 12 characters.");

    if (!checks.uppercase)
        feedback.push("Consider adding uppercase letters.");

    if (!checks.lowercase)
        feedback.push("Consider adding lowercase letters.");

    if (!checks.number)
        feedback.push("Consider adding numbers.");

    if (!checks.special)
        feedback.push("Consider adding special characters.");

    const isCommon = commonPasswords.some(
        item => value.toLowerCase().includes(item)
    );

    const predictable = /(.)\1{2,}|1234|abcd|qwerty/i
        .test(value);

    if (isCommon || predictable) {
        score = Math.min(score, 2);
        feedback.push(
            "Avoid common passwords and predictable patterns."
        );
    }

    if (value.length < 8) {
        score = Math.min(score, 1);
    } else if (value.length < 12) {
        score = Math.min(score, 2);
    } else if (value.length < 16) {
        score = Math.min(score, 4);
    }

    let strength;
    let color;
    let width;

    if (score <= 1) {
        strength = "Weak";
        color = "#ef4444";
        width = "25%";
    } else if (score <= 3) {
        strength = "Medium";
        color = "#f59e0b";
        width = "50%";
    } else if (score === 4) {
        strength = "Strong";
        color = "#38bdf8";
        width = "75%";
    } else {
        strength = "Very Strong";
        color = "#34d399";
        width = "100%";
    }

    strengthBar.style.width = width;
    strengthBar.style.background = color;

    strengthText.textContent =
        "Password strength: " + strength;

    strengthText.style.color = color;

    if (value.length < 16) {
        feedback.push(
            "Aim for 16 or more characters for better security."
        );
    }

    suggestions.textContent = feedback.length
        ? feedback.join(" ")
        : "Good basic strength indicators. Use a unique password for every account.";
}

// Real-time password analysis
password.addEventListener("input", () => {
    status.textContent = "";
    analyzePassword();
});

// Show or hide password
togglePassword.addEventListener("click", () => {
    const hidden = password.type === "password";

    password.type = hidden ? "text" : "password";
    togglePassword.textContent = hidden ? "Hide" : "Show";
});

// Generate unbiased secure random numbers
function secureRandom(max) {
    const array = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    do {
        crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
}

// Secure password generator
generatePassword.addEventListener("click", () => {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()-_=+?";

    const all = upper + lower + numbers + symbols;

    const characters = [
        upper[secureRandom(upper.length)],
        lower[secureRandom(lower.length)],
        numbers[secureRandom(numbers.length)],
        symbols[secureRandom(symbols.length)]
    ];

    while (characters.length < 20) {
        characters.push(all[secureRandom(all.length)]);
    }

    // Securely shuffle the password
    for (let i = characters.length - 1; i > 0; i--) {
        const j = secureRandom(i + 1);

        [characters[i], characters[j]] =
            [characters[j], characters[i]];
    }

    password.value = characters.join("");
    password.type = "text";
    togglePassword.textContent = "Hide";

    analyzePassword();

    status.textContent =
        "Secure random password generated!";
});

// Copy password to clipboard
copyPassword.addEventListener("click", async () => {
    if (!password.value) {
        status.textContent = "Enter or generate a password first.";
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);

        status.textContent = "Password copied to clipboard!";
    } catch (error) {
        status.textContent =
            "Unable to copy. Please copy the password manually.";
    }
});

// Initialize application
analyzePassword();
