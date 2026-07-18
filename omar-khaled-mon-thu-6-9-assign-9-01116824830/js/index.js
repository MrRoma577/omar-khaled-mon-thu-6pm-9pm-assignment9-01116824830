
// ============ DATA MANAGEMENT ============
let contacts = [];
let currentFilter = 'all';
let searchQuery = '';
let tempImageData = null; // For storing image during form

// Load contacts from localStorage
function loadContacts() {
    const stored = localStorage.getItem('contacts');
    if (stored) {
        contacts = JSON.parse(stored);
    } else {
        // Sample data with images
        contacts = [
            {
                id: '1',
                name: 'Omar',
                phone: '01234567895',
                email: 'omar@example.com',
                address: 'Alexandria, abu_yossef',
                group: 'Friends',
                notes: 'College friend',
                isFavorite: true,
                isEmergency: false,
                image: null, // Will use default avatar
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                name: 'Sarah Ahmed',
                phone: '01123456789',
                email: 'sarah@test.com',
                address: 'Cairo, Egypt',
                group: 'Work',
                notes: 'Colleague from design team',
                isFavorite: false,
                isEmergency: false,
                image: null,
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                name: 'Mohamed Ali',
                phone: '01098765432',
                email: 'mohamed@example.com',
                address: 'Giza, Egypt',
                group: 'Family',
                notes: 'Cousin',
                isFavorite: true,
                isEmergency: true,
                image: null,
                createdAt: new Date().toISOString()
            }
        ];
        saveContacts();
    }
    renderAll();
}

function saveContacts() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// ============ IMAGE HANDLING ============
function handleImageUpload(event, previewId) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const imageData = e.target.result;
        tempImageData = imageData;

        // Update preview
        const preview = document.getElementById(previewId);
        if (preview) {
            preview.innerHTML = `<img src="${imageData}" alt="Contact photo">`;
        }

        // Show remove button
        const removeBtn = document.getElementById('imageRemoveBtn');
        if (removeBtn) removeBtn.style.display = 'inline-block';
    };
    reader.readAsDataURL(file);
}

function removeImage(previewId) {
    tempImageData = null;
    const preview = document.getElementById(previewId);
    if (preview) {
        preview.innerHTML = `<div class="placeholder">📷</div>`;
    }
    const removeBtn = document.getElementById('imageRemoveBtn');
    if (removeBtn) removeBtn.style.display = 'none';

    // Clear file input
    const fileInput = document.getElementById('imageUploadInput');
    if (fileInput) fileInput.value = '';
}

function getAvatarHTML(contact) {
    if (contact.image) {
        return `<img src="${contact.image}" alt="${contact.name}">`;
    } else {
        const initials = contact.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        return initials;
    }
}

function getAvatarColor(name) {
    const colors = [
        '#4A90E2', '#E74C3C', '#2ECC71', '#F39C12', '#9B59B6',
        '#1ABC9C', '#E67E22', '#3498DB', '#E74C3C', '#2ECC71'
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
}

// ============ ADD CONTACT WITH IMAGE ============
function showAddContact() {
    tempImageData = null;

    Swal.fire({
        title: 'Add New Contact',
        html: `
                    <div style="text-align: left; max-width: 100%; padding: 5px;">
                        <!-- Image Upload -->
                        <div class="image-preview-container">
                            <div class="image-preview" id="imagePreview">
                                <div class="placeholder">📷</div>
                            </div>
                            <div style="display: flex; gap: 8px;">
                                <button type="button" class="image-upload-btn" onclick="document.getElementById('imageUploadInput').click()">
                                    📸 Upload Photo
                                </button>
                                <button type="button" class="image-remove-btn" id="imageRemoveBtn" style="display: none;" onclick="removeImage('imagePreview')">
                                    ❌ Remove
                                </button>
                            </div>
                            <input type="file" id="imageUploadInput" class="image-upload-input" 
                                   accept="image/*" onchange="handleImageUpload(event, 'imagePreview')">
                            <span style="font-size: 11px; color: #999;">Upload a profile photo (optional)</span>
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Full Name <span style="color: #dc3545;">*</span>
                            </label>
                            <input id="contact-name" class="swal2-input" placeholder="Enter full name" 
                                   style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px;">
                        </div>
                        
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Phone Number <span style="color: #dc3545;">*</span>
                            </label>
                            <input id="contact-phone" class="swal2-input" placeholder="e.g., 01012345678" 
                                   style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px;">
                        </div>
                        
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Email Address
                            </label>
                            <input id="contact-email" class="swal2-input" placeholder="name@example.com" type="email"
                                   style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px;">
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Address
                            </label>
                            <textarea id="contact-address" class="swal2-textarea" placeholder="Enter address" 
                                      style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; min-height: 50px;"></textarea>
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Group
                            </label>
                            <select id="contact-group" class="swal2-input" 
                                    style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; background: white;">
                                <option value="Uncategorized">Select a group</option>
                                <option value="Family">👨‍👩‍👧‍👦 Family</option>
                                <option value="Friends">🤝 Friends</option>
                                <option value="Work">💼 Work</option>
                                <option value="Business">🏢 Business</option>
                                <option value="Emergency">🚨 Emergency</option>
                                <option value="Other">📌 Other</option>
                            </select>
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Notes
                            </label>
                            <textarea id="contact-notes" class="swal2-textarea" placeholder="Add notes about this contact" 
                                      style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; min-height: 50px;"></textarea>
                        </div>

                        <div style="display: flex; gap: 30px; margin-top: 10px;">
                            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px;">
                                <input type="checkbox" id="contact-favorite" style="width: 18px; height: 18px; cursor: pointer; accent-color: #ffc107;">
                                ⭐ Favorite
                            </label>
                            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px;">
                                <input type="checkbox" id="contact-emergency" style="width: 18px; height: 18px; cursor: pointer; accent-color: #dc3545;">
                                🚨 Emergency
                            </label>
                        </div>
                    </div>
                `,
        icon: 'info',
        iconColor: '#4A90E2',
        showCancelButton: true,
        confirmButtonColor: '#4A90E2',
        cancelButtonColor: '#6c757d',
        confirmButtonText: '💾 Save Contact',
        cancelButtonText: 'Cancel',
        focusConfirm: false,
        width: 540,
        padding: '1.5rem',
        didOpen: () => {
            // Reset image temp data when dialog opens
            tempImageData = null;
        },
        preConfirm: () => {
            const name = document.getElementById('contact-name')?.value?.trim();
            const phone = document.getElementById('contact-phone')?.value?.trim();
            const email = document.getElementById('contact-email')?.value?.trim();
            const address = document.getElementById('contact-address')?.value?.trim();
            const group = document.getElementById('contact-group')?.value || 'Uncategorized';
            const notes = document.getElementById('contact-notes')?.value?.trim();
            const isFavorite = document.getElementById('contact-favorite')?.checked || false;
            const isEmergency = document.getElementById('contact-emergency')?.checked || false;

            if (!name) {
                Swal.showValidationMessage('⚠️ Full Name is required!');
                return false;
            }
            if (!phone) {
                Swal.showValidationMessage('⚠️ Phone Number is required!');
                return false;
            }

            const phoneDigits = phone.replace(/\D/g, '');
            if (phoneDigits.length < 10 || phoneDigits.length > 15) {
                Swal.showValidationMessage('⚠️ Please enter a valid phone number (10-15 digits)');
                return false;
            }

            if (email && !email.includes('@')) {
                Swal.showValidationMessage('⚠️ Please enter a valid email address');
                return false;
            }

            return {
                id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
                name: name,
                phone: phone,
                email: email || 'Not provided',
                address: address || 'Not provided',
                group: group === 'Uncategorized' ? 'Uncategorized' : group,
                notes: notes || 'No notes',
                isFavorite: isFavorite,
                isEmergency: isEmergency,
                image: tempImageData || null, // Save the image data
                createdAt: new Date().toISOString()
            };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const newContact = result.value;
            contacts.unshift(newContact);
            saveContacts();
            renderAll();
            tempImageData = null;

            Swal.fire({
                title: '✅ Contact Saved!',
                text: `${newContact.name} has been added successfully.`,
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
        tempImageData = null;
    });
}

// ============ EDIT CONTACT WITH IMAGE ============
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;

    tempImageData = contact.image || null;

    Swal.fire({
        title: 'Edit Contact',
        html: `
                    <div style="text-align: left; max-width: 100%; padding: 5px;">
                        <!-- Image Upload -->
                        <div class="image-preview-container">
                            <div class="image-preview" id="imagePreview">
                                ${contact.image ? `<img src="${contact.image}" alt="Contact photo">` : '<div class="placeholder">📷</div>'}
                            </div>
                            <div style="display: flex; gap: 8px;">
                                <button type="button" class="image-upload-btn" onclick="document.getElementById('imageUploadInput').click()">
                                    📸 Upload Photo
                                </button>
                                <button type="button" class="image-remove-btn" id="imageRemoveBtn" ${contact.image ? '' : 'style="display: none;"'} onclick="removeImage('imagePreview')">
                                    ❌ Remove
                                </button>
                            </div>
                            <input type="file" id="imageUploadInput" class="image-upload-input" 
                                   accept="image/*" onchange="handleImageUpload(event, 'imagePreview')">
                            <span style="font-size: 11px; color: #999;">Upload a profile photo (optional)</span>
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Full Name <span style="color: #dc3545;">*</span>
                            </label>
                            <input id="edit-name" class="swal2-input" value="${contact.name}" 
                                   style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px;">
                        </div>
                        
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Phone Number <span style="color: #dc3545;">*</span>
                            </label>
                            <input id="edit-phone" class="swal2-input" value="${contact.phone}" 
                                   style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px;">
                        </div>
                        
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Email Address
                            </label>
                            <input id="edit-email" class="swal2-input" value="${contact.email !== 'Not provided' ? contact.email : ''}" 
                                   placeholder="name@example.com" type="email"
                                   style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px;">
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Address
                            </label>
                            <textarea id="edit-address" class="swal2-textarea" 
                                      style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; min-height: 50px;">${contact.address !== 'Not provided' ? contact.address : ''}</textarea>
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Group
                            </label>
                            <select id="edit-group" class="swal2-input" 
                                    style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; background: white;">
                                <option value="Uncategorized" ${contact.group === 'Uncategorized' ? 'selected' : ''}>Select a group</option>
                                <option value="Family" ${contact.group === 'Family' ? 'selected' : ''}>👨‍👩‍👧‍👦 Family</option>
                                <option value="Friends" ${contact.group === 'Friends' ? 'selected' : ''}>🤝 Friends</option>
                                <option value="Work" ${contact.group === 'Work' ? 'selected' : ''}>💼 Work</option>
                                <option value="Business" ${contact.group === 'Business' ? 'selected' : ''}>🏢 Business</option>
                                <option value="Emergency" ${contact.group === 'Emergency' ? 'selected' : ''}>🚨 Emergency</option>
                                <option value="Other" ${contact.group === 'Other' ? 'selected' : ''}>📌 Other</option>
                            </select>
                        </div>

                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #333; font-size: 14px;">
                                Notes
                            </label>
                            <textarea id="edit-notes" class="swal2-textarea" 
                                      style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; min-height: 50px;">${contact.notes !== 'No notes' ? contact.notes : ''}</textarea>
                        </div>

                        <div style="display: flex; gap: 30px; margin-top: 10px;">
                            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px;">
                                <input type="checkbox" id="edit-favorite" ${contact.isFavorite ? 'checked' : ''} 
                                       style="width: 18px; height: 18px; cursor: pointer; accent-color: #ffc107;">
                                ⭐ Favorite
                            </label>
                            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px;">
                                <input type="checkbox" id="edit-emergency" ${contact.isEmergency ? 'checked' : ''} 
                                       style="width: 18px; height: 18px; cursor: pointer; accent-color: #dc3545;">
                                🚨 Emergency
                            </label>
                        </div>
                    </div>
                `,
        icon: 'info',
        iconColor: '#4A90E2',
        showCancelButton: true,
        confirmButtonColor: '#4A90E2',
        cancelButtonColor: '#6c757d',
        confirmButtonText: '💾 Update Contact',
        cancelButtonText: 'Cancel',
        focusConfirm: false,
        width: 540,
        padding: '1.5rem',
        preConfirm: () => {
            const name = document.getElementById('edit-name')?.value?.trim();
            const phone = document.getElementById('edit-phone')?.value?.trim();
            const email = document.getElementById('edit-email')?.value?.trim();
            const address = document.getElementById('edit-address')?.value?.trim();
            const group = document.getElementById('edit-group')?.value || 'Uncategorized';
            const notes = document.getElementById('edit-notes')?.value?.trim();
            const isFavorite = document.getElementById('edit-favorite')?.checked || false;
            const isEmergency = document.getElementById('edit-emergency')?.checked || false;

            if (!name) {
                Swal.showValidationMessage('⚠️ Full Name is required!');
                return false;
            }
            if (!phone) {
                Swal.showValidationMessage('⚠️ Phone Number is required!');
                return false;
            }

            const phoneDigits = phone.replace(/\D/g, '');
            if (phoneDigits.length < 10 || phoneDigits.length > 15) {
                Swal.showValidationMessage('⚠️ Please enter a valid phone number (10-15 digits)');
                return false;
            }

            if (email && !email.includes('@')) {
                Swal.showValidationMessage('⚠️ Please enter a valid email address');
                return false;
            }

            return {
                ...contact,
                name: name,
                phone: phone,
                email: email || 'Not provided',
                address: address || 'Not provided',
                group: group === 'Uncategorized' ? 'Uncategorized' : group,
                notes: notes || 'No notes',
                isFavorite: isFavorite,
                isEmergency: isEmergency,
                image: tempImageData || null
            };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const index = contacts.findIndex(c => c.id === id);
            contacts[index] = result.value;
            saveContacts();
            renderAll();
            tempImageData = null;

            Swal.fire({
                title: '✅ Contact Updated!',
                text: `${result.value.name} has been updated successfully.`,
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
        tempImageData = null;
    });
}

// ============ DELETE CONTACT ============
function deleteContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;

    Swal.fire({
        title: 'Delete Contact?',
        text: `Are you sure you want to delete "${contact.name}"? This action cannot be undone.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, delete',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            contacts = contacts.filter(c => c.id !== id);
            saveContacts();
            renderAll();

            Swal.fire({
                title: '🗑️ Deleted!',
                text: 'Contact has been removed.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

// ============ FILTER AND SEARCH ============
function getFilteredContacts() {
    let filtered = contacts;

    if (currentFilter === 'favorites') {
        filtered = filtered.filter(c => c.isFavorite);
    } else if (currentFilter === 'emergency') {
        filtered = filtered.filter(c => c.isEmergency);
    } else if (currentFilter !== 'all') {
        filtered = filtered.filter(c =>
            c.group.toLowerCase() === currentFilter.toLowerCase()
        );
    }

    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(c =>
            c.name.toLowerCase().includes(query) ||
            c.phone.includes(query) ||
            c.email.toLowerCase().includes(query)
        );
    }

    return filtered;
}

function filterByCategory(category) {
    currentFilter = category;
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });
    renderContacts();
}

function filterContacts() {
    searchQuery = document.getElementById('searchInput').value;
    renderContacts();
}

// ============ RENDER FUNCTIONS ============
function renderAll() {
    updateStats();
    updateCounts();
    renderContacts();
    renderSidebars();
}

function updateStats() {
    document.getElementById('totalContacts').textContent = contacts.length;
    document.getElementById('favoriteCount').textContent = contacts.filter(c => c.isFavorite).length;
    document.getElementById('emergencyCount').textContent = contacts.filter(c => c.isEmergency).length;
}

function updateCounts() {
    document.getElementById('countAll').textContent = contacts.length;
    document.getElementById('countFavorites').textContent = contacts.filter(c => c.isFavorite).length;
    document.getElementById('countEmergency').textContent = contacts.filter(c => c.isEmergency).length;
    document.getElementById('countFamily').textContent = contacts.filter(c => c.group === 'Family').length;
    document.getElementById('countFriends').textContent = contacts.filter(c => c.group === 'Friends').length;
    document.getElementById('countWork').textContent = contacts.filter(c => c.group === 'Work').length;
}

function renderContacts() {
    const container = document.getElementById('contactsContainer');
    const filtered = getFilteredContacts();

    if (filtered.length === 0) {
        container.innerHTML = `
                    <div class="empty-state" style="padding: 40px;">
                        <span class="emoji">👤</span>
                        <p style="font-size: 16px; font-weight: 500;">No contacts found</p>
                        <p style="font-size: 14px; margin-top: 5px;">Try adjusting your search or filters</p>
                    </div>
                `;
        return;
    }

    container.innerHTML = filtered.map(contact => {
        const avatarColor = getAvatarColor(contact.name);
        return `
                    <div class="contact-card">
                        <div class="contact-avatar" style="background: ${avatarColor};">
                            ${getAvatarHTML(contact)}
                        </div>
                        <div class="contact-info">
                            <div class="contact-name">
                                ${contact.name}
                                ${contact.isFavorite ? '<span class="favorite-star">⭐</span>' : ''}
                            </div>
                            <div class="contact-details">
                                <span>📱 ${contact.phone}</span>
                                ${contact.email !== 'Not provided' ? `<span>📧 ${contact.email}</span>` : ''}
                                ${contact.address !== 'Not provided' ? `<span>📍 ${contact.address}</span>` : ''}
                                <span class="badge ${contact.isEmergency ? 'badge-emergency' : ''}">
                                    ${contact.isEmergency ? '🚨 ' : ''}${contact.group}
                                </span>
                            </div>
                        </div>
                        <div class="contact-actions">
                            <button class="btn-edit" onclick="editContact('${contact.id}')">✏️ Edit</button>
                            <button class="btn-delete" onclick="deleteContact('${contact.id}')">🗑️</button>
                        </div>
                    </div>
                `;
    }).join('');
}

function renderSidebars() {
    // Favorites
    const favorites = contacts.filter(c => c.isFavorite);
    const favContainer = document.getElementById('favoritesSidebar');
    if (favorites.length === 0) {
        favContainer.innerHTML = `
                    <div class="empty-state">
                        <span class="emoji">⭐</span>
                        <p>No favorite contacts</p>
                    </div>
                `;
    } else {
        favContainer.innerHTML = favorites.map(c => {
            const color = getAvatarColor(c.name);
            return `
                        <div class="sidebar-contact">
                            <div class="avatar" style="background: ${color};">
                                ${getAvatarHTML(c)}
                            </div>
                            <div class="info">
                                <div class="name">${c.name}</div>
                                <div class="phone">📱 ${c.phone}</div>
                            </div>
                        </div>
                    `;
        }).join('');
    }

    // Emergency
    const emergencies = contacts.filter(c => c.isEmergency);
    const emerContainer = document.getElementById('emergencySidebar');
    if (emergencies.length === 0) {
        emerContainer.innerHTML = `
                    <div class="empty-state">
                        <span class="emoji">🆘</span>
                        <p>No emergency contacts</p>
                    </div>
                `;
    } else {
        emerContainer.innerHTML = emergencies.map(c => {
            const color = getAvatarColor(c.name);
            return `
                        <div class="sidebar-contact">
                            <div class="avatar" style="background: ${color};">
                                ${getAvatarHTML(c)}
                            </div>
                            <div class="info">
                                <div class="name">${c.name}</div>
                                <div class="phone">📱 ${c.phone}</div>
                            </div>
                        </div>
                    `;
        }).join('');
    }
}

// ============ EXPORT CONTACTS ============
function exportContacts() {
    if (contacts.length === 0) {
        Swal.fire('No contacts', 'Add some contacts first!', 'info');
        return;
    }

    // Remove image data for export to keep file small
    const exportData = contacts.map(({ image, ...rest }) => rest);
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const exportFileDefaultName = `contacts_backup_${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    Swal.fire('✅ Exported!', 'Contacts exported successfully.', 'success');
}

// ============ INITIALIZATION ============
// Make functions globally available
window.showAddContact = showAddContact;
window.editContact = editContact;
window.deleteContact = deleteContact;
window.filterByCategory = filterByCategory;
window.filterContacts = filterContacts;
window.exportContacts = exportContacts;
window.handleImageUpload = handleImageUpload;
window.removeImage = removeImage;

// Load contacts on page load
document.addEventListener('DOMContentLoaded', loadContacts);
