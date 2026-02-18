// Data Mock
const donors = [
    { id: 1, name: "Sarah Jenkins", bloodGroup: "O+", location: "New York, NY", lastDonation: "2 months ago", verified: true, available: true, org: "RedCross" },
    { id: 2, name: "Michael Chen", bloodGroup: "A-", location: "Brooklyn, NY", lastDonation: "1 week ago", verified: true, available: false, org: "HealthFirst" },
    { id: 3, name: "Jessica Williams", bloodGroup: "B+", location: "Queens, NY", lastDonation: "3 months ago", verified: true, available: true, org: "City Hosp" },
    { id: 4, name: "David Smith", bloodGroup: "AB+", location: "Manhattan, NY", lastDonation: "1 month ago", verified: false, available: true, org: "Freelance" },
    { id: 5, name: "Emily Davis", bloodGroup: "O-", location: "Jersey City, NJ", lastDonation: "4 months ago", verified: true, available: true, org: "RedCross" },
    { id: 6, name: "James Wilson", bloodGroup: "B-", location: "Hoboken, NJ", lastDonation: "2 weeks ago", verified: true, available: false, org: "RedCross" },
    { id: 7, name: "Maria Garcia", bloodGroup: "A+", location: "Bronx, NY", lastDonation: "5 months ago", verified: true, available: true, org: "HealthFirst" },
    { id: 8, name: "Robert Johnson", bloodGroup: "O+", location: "Staten Island, NY", lastDonation: "Just now", verified: true, available: false, org: "City Hosp" },
];

// DOM Elements
const donorGrid = document.getElementById('donor-grid');
const bgFilter = document.getElementById('bg-filter');
const locationFilter = document.getElementById('location-filter');
const availableToggle = document.getElementById('available-toggle');
const applyBtn = document.getElementById('apply-filters');
const resetBtn = document.getElementById('reset-filters');
const noResults = document.getElementById('no-results');

// Render Function
function renderDonors(data) {
    if (!donorGrid) return; // Guard for pages without grid

    donorGrid.innerHTML = '';

    if (data.length === 0) {
        noResults.style.display = 'block';
        return;
    } else {
        noResults.style.display = 'none';
    }

    data.forEach(donor => {
        const card = document.createElement('div');
        card.className = 'donor-card';
        card.innerHTML = `
            <div style="position: absolute; top: 15px; right: 15px;">
                <span class="badge ${getBloodBadgeClass(donor.bloodGroup)}">${donor.bloodGroup}</span>
            </div>
            
            <div class="donor-header">
                <div class="donor-avatar">
                   <i class="ph ph-user"></i>
                </div>
                <div>
                    <h3 style="font-size: 1.1rem; margin-bottom: 4px;">${donor.name}</h3>
                    <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; align-items: center; gap: 6px;">
                        ${donor.verified ? '<i class="ph-fill ph-seal-check text-blue" title="Verified"></i> Verified' : ''}
                    </div>
                </div>
            </div>

            <div style="margin-bottom: 20px;">
                <div class="info-row">
                    <span>Location</span>
                    <span class="info-val">${donor.location}</span>
                </div>
                <div class="info-row">
                    <span>Last Donation</span>
                    <span class="info-val">${donor.lastDonation}</span>
                </div>
                <div class="info-row">
                    <span>Organization</span>
                    <span class="info-val">${donor.org}</span>
                </div>
                <div class="info-row">
                    <span>Availability</span>
                    <span class="info-val" style="display: flex; align-items: center;">
                        <span class="status-dot ${donor.available ? 'status-available' : 'status-busy'}"></span>
                        ${donor.available ? 'Available' : 'Busy'}
                    </span>
                </div>
            </div>

            <div style="display: flex; gap: 10px;">
                <button class="btn btn-primary" style="flex: 1; justify-content: center; font-size: 0.9rem; padding: 10px;">
                    <i class="ph ph-phone"></i> Call
                </button>
                <button class="btn btn-secondary" style="width: 44px; padding: 0; justify-content: center;">
                    <i class="ph ph-chat-text"></i>
                </button>
            </div>
        `;
        donorGrid.appendChild(card);
    });
}

function getBloodBadgeClass(bg) {
    if (bg.includes('-')) return 'badge-urgent'; // Red for negative
    return 'badge-verified'; // Blue for positive (Arbitrary style choice for contrast)
}

// Filter Logic
function filterDonors() {
    const bgVal = bgFilter.value;
    const locVal = locationFilter.value.toLowerCase();
    const showAvail = availableToggle.checked;

    const filtered = donors.filter(d => {
        const matchBg = bgVal === 'all' || d.bloodGroup === bgVal;
        const matchLoc = d.location.toLowerCase().includes(locVal);
        const matchAvail = !showAvail || d.available;
        return matchBg && matchLoc && matchAvail;
    });

    renderDonors(filtered);
}

// Event Listeners
if (applyBtn) {
    applyBtn.addEventListener('click', filterDonors);
    locationFilter.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filterDonors();
    });

    resetBtn.addEventListener('click', () => {
        bgFilter.value = 'all';
        locationFilter.value = '';
        availableToggle.checked = false;
        renderDonors(donors);
    });

    // Initial load
    renderDonors(donors);
}

// Emergency Data Mock
const emergencies = [
    { id: 1, bloodGroup: "AB-", units: 2, hospital: "City General Hospital", location: "Downtown, NY", posted: "10 mins ago", severity: "Critical" },
    { id: 2, bloodGroup: "O-", units: 4, hospital: "St. Mary's Trauma Center", location: "Brooklyn, NY", posted: "25 mins ago", severity: "High" },
    { id: 3, bloodGroup: "B+", units: 1, hospital: "Queens Children's Hospital", location: "Queens, NY", posted: "1 hour ago", severity: "Medium" },
    { id: 4, bloodGroup: "A+", units: 3, hospital: "Memorial Hospital", location: "Jersey City, NJ", posted: "2 hours ago", severity: "High" },
    { id: 5, bloodGroup: "O+", units: 2, hospital: "Northside Clinic", location: "Bronx, NY", posted: "3 hours ago", severity: "Medium" }
];

const emergencyGrid = document.getElementById('emergency-grid');

function renderEmergencies() {
    if (!emergencyGrid) return;

    emergencyGrid.innerHTML = '';
    emergencies.forEach(req => {
        const card = document.createElement('div');
        card.className = 'request-card';
        card.innerHTML = `
            <div class="urgency-indicator"></div>
            <div class="req-header">
                <div class="blood-type-display">${req.bloodGroup}</div>
                <div style="text-align: right;">
                    <span class="badge badge-urgent" style="margin-bottom: 6px; display: inline-block;">${req.severity}</span>
                    <div class="req-time"><i class="ph ph-clock"></i> ${req.posted}</div>
                </div>
            </div>
            
            <div style="margin-bottom: 8px;">
                <h3 style="font-size: 1.2rem; margin-bottom: 4px;">${req.units} Units Required</h3>
                <p class="text-muted" style="font-size: 0.9rem;">Patient #8829 • Trauma Ward</p>
            </div>

            <div class="hospital-info">
                <h4><i class="ph-fill ph-hospital text-blue"></i> ${req.hospital}</h4>
                <p class="text-muted" style="font-size: 0.9rem; margin-left: 24px;">${req.location}</p>
            </div>

            <div class="req-actions">
                <button class="btn btn-primary" style="justify-content: center; background: var(--danger);">
                    <i class="ph ph-phone"></i> Contact
                </button>
                <button class="btn btn-outline" style="justify-content: center;">
                    <i class="ph ph-share-network"></i> Share
                </button>
            </div>
        `;
        emergencyGrid.appendChild(card);
    });
}

// Init Emergency Page
renderEmergencies();

/* -------------------------------------------------------------------------- */
/*                                AUTHENTICATION                              */
/* -------------------------------------------------------------------------- */

// API Helpers
async function apiCall(endpoint, method, data) {
    try {
        const response = await fetch(endpoint, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (err) {
        console.error("API Error:", err);
        return { success: false, message: "Network error. Please try again." };
    }
}

// User State Management
const authState = {
    token: localStorage.getItem('authToken'),
    user: JSON.parse(localStorage.getItem('authUser') || 'null')
};

function updateAuthUI() {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) return;

    if (authState.user) {
        navActions.innerHTML = `
            <span style="font-weight: 500; margin-right: 10px;">Hello, ${authState.user.name}</span>
            <button onclick="logoutUser()" class="btn btn-outline" style="padding: 8px 12px;"><i class="ph ph-sign-out"></i></button>
        `;
    } else {
        // Reset to default
        if (!window.location.href.includes('login.html') && !window.location.href.includes('register.html')) {
            navActions.innerHTML = `
                <a href="login.html" class="btn btn-outline">Login</a>
                <a href="register.html" class="btn btn-primary">Join Now</a>
            `;
        }
    }
}

// Register
async function registerUser(event) {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Creating Account...';
    btn.disabled = true;

    // Basic form extraction
    const firstName = form.querySelector('input[placeholder="John"]').value;
    const lastName = form.querySelector('input[placeholder="Doe"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    const role = form.querySelector('select').value;

    const res = await apiCall('/api/register', 'POST', { firstName, lastName, email, password, role });

    if (res.success) {
        alert("Registration Successful! Please sign in."); // Simple feedback
        window.location.href = 'login.html';
    } else {
        alert(res.message);
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// Login
async function loginUser(event) {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Signing In...';
    btn.disabled = true;

    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;

    const res = await apiCall('/api/login', 'POST', { email, password });

    if (res.success) {
        // Save Session
        localStorage.setItem('authToken', res.token);
        localStorage.setItem('authUser', JSON.stringify(res.user));
        authState.token = res.token;
        authState.user = res.user;

        window.location.href = 'index.html';
    } else {
        alert(res.message);
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

function logoutUser() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    window.location.href = 'index.html';
}

// Init Auth UI
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
});

// Attach global functions to window for onclick access
window.registerUser = registerUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
