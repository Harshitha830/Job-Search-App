// Apply to Job Function
function applyJob(jobName) {
    const applicationsList = document.getElementById("applicationsList");
    
    // Remove empty state message if exists
    const emptyState = applicationsList.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
    
    // Check if already applied
    const existingApplications = Array.from(applicationsList.children);
    const alreadyApplied = existingApplications.some(li => li.textContent.includes(jobName));
    
    if (alreadyApplied) {
        alert("You have already applied to this job!");
        return;
    }
    
    // Add to applications list
    const li = document.createElement("li");
    li.innerHTML = `<strong>${jobName}</strong> - Status: <span style="color: #f39c12;">Pending</span>`;
    applicationsList.appendChild(li);
    
    // Show notification
    showNotification(`Application submitted for ${jobName}`);
    
    // Success alert
    alert(`Successfully applied to ${jobName}!`);
    
    // Scroll to applications section
    document.getElementById('applications').scrollIntoView({ behavior: 'smooth' });
}

// Save Job Function
function saveJob(jobName) {
    const savedList = document.getElementById("savedList");
    
    // Remove empty state message if exists
    const emptyState = savedList.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
    
    // Check if already saved
    const existingSaved = Array.from(savedList.children);
    const alreadySaved = existingSaved.some(li => li.textContent.includes(jobName));
    
    if (alreadySaved) {
        alert("This job is already in your saved list!");
        return;
    }
    
    // Add to saved list
    const li = document.createElement("li");
    li.innerHTML = `<strong>${jobName}</strong> <button onclick="removeSavedJob(this)" style="float: right; padding: 5px 10px; background: #e74c3c; color: white; border: none; border-radius: 4px; cursor: pointer;">Remove</button>`;
    savedList.appendChild(li);
    
    // Show notification
    showNotification(`${jobName} saved successfully!`);
    
    // Success alert
    alert(`${jobName} has been saved!`);
}

// Remove Saved Job Function
function removeSavedJob(button) {
    const li = button.parentElement;
    const savedList = document.getElementById("savedList");
    
    li.remove();
    
    // Add empty state if no saved jobs
    if (savedList.children.length === 0) {
        const emptyLi = document.createElement("li");
        emptyLi.className = "empty-state";
        emptyLi.textContent = "No saved jobs yet. Save jobs to apply later!";
        savedList.appendChild(emptyLi);
    }
    
    showNotification("Job removed from saved list");
}

// Save Profile Function
function saveProfile(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Simulate profile save
    showNotification("Profile updated successfully!");
    alert("Profile Saved Successfully!");
    
    // Optionally reset form or keep data
    // form.reset();
}

// Show Notification Function
function showNotification(message) {
    const notificationsList = document.getElementById("notificationsList");
    
    // Create notification element
    const div = document.createElement("div");
    div.className = "notification";
    div.innerHTML = `<p>${message}</p>`;
    
    // Add to top of notifications
    notificationsList.insertBefore(div, notificationsList.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        div.style.transition = "opacity 0.5s ease";
        div.style.opacity = "0";
        setTimeout(() => div.remove(), 500);
    }, 5000);
}

// Search Jobs Function
function searchJobs() {
    const searchInput = document.getElementById("searchInput").value.toLowerCase();
    const jobType = document.getElementById("jobType").value;
    const location = document.getElementById("location").value;
    const minSalary = document.getElementById("minSalary").value;
    const maxSalary = document.getElementById("maxSalary").value;
    
    if (!searchInput && !jobType && !location && !minSalary && !maxSalary) {
        alert("Please enter search criteria!");
        return;
    }
    
    let searchMessage = `Searching for jobs`;
    if (searchInput) searchMessage += ` matching "${searchInput}"`;
    if (jobType) searchMessage += `, Type: ${jobType}`;
    if (location) searchMessage += `, Location: ${location}`;
    if (minSalary || maxSalary) searchMessage += `, Salary: ${minSalary || '0'}-${maxSalary || '∞'} LPA`;
    
    showNotification(searchMessage);
    alert(searchMessage + "\n\nSearch results would appear here in a full implementation.");
}

// Logout Function
function logout() {
    const confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
        showNotification("Logged out successfully!");
        alert("You have been logged out!");
        
        // In a real app, this would clear session/tokens
        // For demo, reload page after a delay
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Welcome notification
    console.log("Job Search Portal loaded successfully!");
});

// Additional utility functions

// Update application status (simulated)
function updateApplicationStatus(jobName, status) {
    const applicationsList = document.getElementById("applicationsList");
    const applications = Array.from(applicationsList.children);
    
    applications.forEach(li => {
        if (li.textContent.includes(jobName)) {
            const statusColors = {
                'Pending': '#f39c12',
                'Shortlisted': '#27ae60',
                'Rejected': '#e74c3c',
                'Interview Scheduled': '#3498db'
            };
            
            li.innerHTML = `<strong>${jobName}</strong> - Status: <span style="color: ${statusColors[status]};">${status}</span>`;
            showNotification(`Application status updated: ${jobName} - ${status}`);
        }
    });
}

// Example: Simulate status update after 10 seconds (for demo)
setTimeout(() => {
    // This is just for demonstration
    // updateApplicationStatus('Frontend Developer at Google', 'Shortlisted');
}, 10000);
