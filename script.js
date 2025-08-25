// Function to switch between different pages (Welcome, Register, Success)
function showPage(pageId) {
    // Hide all pages first by removing the 'active' class
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Show the selected page by adding the 'active' class
    document.getElementById(pageId).classList.add('active');
}
// Function to validate the registration form inputs
function validateForm() {
    // Get user input values and trim extra spaces
    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let pin = document.getElementById("pincode").value.trim();
    let dob = document.getElementById("dob").value.trim();
    let pass = document.getElementById("password").value.trim();
    let confirmPass = document.getElementById("confirmPassword").value.trim();
    let gender = document.querySelector('input[name="gender"]:checked'); // Check if gender is selected
    let terms = document.getElementById("terms").checked; // Check if terms checkbox is ticked
    // Regular Expressions for validation
    let namePattern = /^[A-Za-z ]{4,}$/; // Only letters and spaces, at least 4 characters
    let emailPattern = /^[a-zA-Z0-9._%+-]+@kpriet\.ac\.in$/; // Must be a KPRIET email
    let phonePattern = /^(\+91[-]?)?[789]\d{9}$/; // Valid Indian phone number
    let pinPattern = /^[0-9]{6}$/; // Exactly 6 digits
    let dobPattern = /^(\d{2}-\d{2}-\d{4}|\d{4}-\d{2}-\d{2})$/; // Date format DD-MM-YYYY or YYYY-MM-DD
    // Validate each field and show alert if invalid
    if (!namePattern.test(name)) { 
        alert("Enter a valid full name (only letters, min 4 chars)."); 
        return false; 
    }
    if (!emailPattern.test(email)) { 
        alert("Enter a valid KPRIET email."); 
        return false; 
    }
    if (!phonePattern.test(phone)) { 
        alert("Enter a valid phone number."); 
        return false; 
    }
    if (!pinPattern.test(pin)) { 
        alert("Enter a valid 6-digit PIN."); 
        return false; 
    }
    if (!dobPattern.test(dob)) { 
        alert("Enter a valid Date of Birth (DD-MM-YYYY or YYYY-MM-DD)."); 
        return false; 
    }
    if (pass.length < 6) { 
        alert("Password must be at least 6 characters."); 
        return false; 
    }
    if (pass !== confirmPass) { 
        alert("Passwords do not match."); 
        return false; 
    }
    if (!gender) { 
        alert("Select your gender."); 
        return false; 
    }
    if (!terms) { 
        alert("You must accept the Terms and Conditions."); 
        return false; 
    }
    // If all validations pass, show the Success page
    showPage('success');
    return false; // Prevent actual form submission (stays on same page)
}
