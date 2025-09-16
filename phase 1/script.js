// Course data
const courses = [
    {
        id: 1,
        title: "Complete JavaScript Bootcamp",
        instructor: "Shraddha Khapra",
        description: "Master JavaScript from basics to advanced concepts including ES6, DOM manipulation, and async programming.",
        price: "₹2,999",
        rating: "⭐⭐⭐⭐⭐ 4.8",
        image: "JS Course",
        videoUrl: "https://example.com/js-course",
        fullDescription: "This comprehensive JavaScript course covers everything from variables and functions to advanced topics like closures, promises, and modern ES6+ features. Perfect for beginners and intermediate developers."
    },
    {
        id: 2,
        title: "React.js Complete Course",
        instructor: "Aman Dhattarwal",
        description: "Build modern web applications with React. Learn components, hooks, state management, and more.",
        price: "₹3,499",
        rating: "⭐⭐⭐⭐⭐ 4.9",
        image: "React Course",
        videoUrl: "https://example.com/react-course",
        fullDescription: "Learn React from scratch and build real-world projects. This course includes React hooks, context API, routing, and state management with Redux. Build 5+ projects."
    },
    {
        id: 3,
        title: "Python for Beginners",
        instructor: "Apna College",
        description: "Start your programming journey with Python. Perfect for absolute beginners.",
        price: "₹1,999",
        rating: "⭐⭐⭐⭐⭐ 4.7",
        image: "Python Course",
        videoUrl: "https://example.com/python-course",
        fullDescription: "A beginner-friendly Python course covering fundamentals, data structures, OOP concepts, and practical projects to build your programming foundation. Includes 50+ coding exercises."
    },
    {
        id: 4,
        title: "Web Development Bootcamp",
        instructor: "Code with Harry",
        description: "Complete web development course covering HTML, CSS, JavaScript, and backend technologies.",
        price: "₹4,999",
        rating: "⭐⭐⭐⭐⭐ 4.8",
        image: "Web Dev Course",
        videoUrl: "https://example.com/webdev-course",
        fullDescription: "Full-stack web development bootcamp covering frontend and backend technologies, databases, deployment, and modern development practices. Build 10+ real-world projects."
    },
    {
        id: 5,
        title: "Data Structures & Algorithms",
        instructor: "Striver",
        description: "Master DSA concepts essential for coding interviews and competitive programming.",
        price: "₹3,999",
        rating: "⭐⭐⭐⭐⭐ 4.9",
        image: "DSA Course",
        videoUrl: "https://example.com/dsa-course",
        fullDescription: "Comprehensive DSA course with 200+ problems, detailed explanations, and interview preparation strategies from top tech companies like Google, Amazon, and Microsoft."
    },
    {
        id: 6,
        title: "Machine Learning Fundamentals",
        instructor: "Krish Naik",
        description: "Learn ML algorithms, data preprocessing, and model building with practical projects.",
        price: "₹5,999",
        rating: "⭐⭐⭐⭐⭐ 4.8",
        image: "ML Course",
        videoUrl: "https://example.com/ml-course",
        fullDescription: "Introduction to machine learning with hands-on projects covering supervised, unsupervised learning, and deep learning basics with Python. Includes 8+ ML projects."
    }
];

// DOM elements
const coursesGrid = document.getElementById('coursesGrid');
const videoSection = document.getElementById('videoSection');
const videoPlayer = document.getElementById('videoPlayer');
const videoTitle = document.getElementById('videoTitle');
const videoDescription = document.getElementById('videoDescription');

// Initialize the application
function init() {
    renderCourses();
    addScrollEffect();
    setupEventListeners();
}

// Render courses
function renderCourses() {
    coursesGrid.innerHTML = '';
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

// Create course card element
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
        <div class="course-image">${course.image}</div>
        <div class="course-content">
            <h3 class="course-title">${course.title}</h3>
            <p class="course-instructor">By ${course.instructor}</p>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="course-price">${course.price}</span>
                <span class="course-rating">${course.rating}</span>
            </div>
            <button class="course-button" onclick="watchCourse(${course.id})">
                Watch Course
            </button>
        </div>
    `;
    return card;
}

// Watch course function
function watchCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        // Hide main sections
        document.getElementById('courses').style.display = 'none';
        document.querySelector('.hero-section').style.display = 'none';
        document.querySelector('.features-section').style.display = 'none';
        
        // Show video section
        videoSection.style.display = 'block';
        videoTitle.textContent = course.title;
        videoDescription.textContent = course.fullDescription;
        
        // Simulate video loading
        videoPlayer.innerHTML = '<div class="loading"></div> Loading video...';
        
        // Track course access
        trackProgress(courseId, 'course_started');
        
        setTimeout(() => {
            videoPlayer.innerHTML = `
                <div style="text-align: center; color: #ff8c00; padding: 2rem;">
                    <h3 style="margin-bottom: 1rem;">🎬 ${course.title}</h3>
                    <p style="margin-bottom: 1rem;">Instructor: ${course.instructor}</p>
                    <div style="margin: 20px 0;">
                        <div style="background: #ff8c00; width: 60px; height: 60px; border-radius: 50%; margin: 0 auto; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.3s ease;" onclick="playVideo(${courseId})">
                            <span style="font-size: 24px; color: white; margin-left: 4px;">▶️</span>
                        </div>
                    </div>
                    <p style="opacity: 0.8;">Click to play demo video</p>
                    <small style="display: block; margin-top: 15px; opacity: 0.6;">Note: This is a demo. In production, integrate with video players like YouTube, Vimeo, or custom video hosting.</small>
                </div>
            `;
        }, 1500);
        
        // Scroll to video section
        videoSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Play video function
function playVideo(courseId) {
    const course = courses.find(c => c.id === courseId);
    videoPlayer.innerHTML = `
        <div style="text-align: center; color: #ff8c00; padding: 2rem;">
            <h3 style="margin-bottom: 1rem;">🎥 Now Playing: ${course.title}</h3>
            <div style="background: #333; padding: 2rem; border-radius: 10px; margin: 1rem 0;">
                <p style="color: white; margin-bottom: 1rem;">Video Content Playing...</p>
                <div style="background: #ff8c00; height: 4px; border-radius: 2px; animation: progress 3s ease-in-out infinite;"></div>
            </div>
            <p style="opacity: 0.8;">Lesson 1: Introduction to ${course.title.split(' ')[1]}</p>
            <button onclick="pauseVideo()" style="background: #666; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; margin-top: 1rem; cursor: pointer;">⏸️ Pause</button>
        </div>
    `;
    
    // Track video play
    trackProgress(courseId, 'video_played');
}

// Pause video function
function pauseVideo() {
    showNotification('Video paused', 'info');
}

// Go back to courses
function goBackToCourses() {
    videoSection.style.display = 'none';
    document.getElementById('courses').style.display = 'block';
    document.querySelector('.hero-section').style.display = 'flex';
    document.querySelector('.features-section').style.display = 'block';
    
    // Scroll to courses section
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
}

// Scroll to courses function
function scrollToCourses() {
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
}

// Show demo function
function showDemo() {
    showNotification('Demo video would play here! This is a sample implementation.', 'info');
}

// Show login function
function showLogin() {
    showNotification('Login functionality would be implemented here with authentication.', 'info');
}

// Add scroll effect to navbar
function addScrollEffect() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(44, 44, 44, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%)';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add click animation to buttons
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            e.target.style.transform = 'scale(0.95)';
            setTimeout(() => {
                e.target.style.transform = '';
            }, 150);
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoSection.style.display === 'block') {
            goBackToCourses();
        }
    });
}

// Search courses functionality
function searchCourses(query) {
    const filteredCourses = courses.filter(course => 
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.instructor.toLowerCase().includes(query.toLowerCase()) ||
        course.description.toLowerCase().includes(query.toLowerCase())
    );
    
    coursesGrid.innerHTML = '';
    filteredCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
    
    if (filteredCourses.length === 0) {
        coursesGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No courses found matching your search.</p>';
    }
}

// Show notification function
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#ff8c00' : type === 'error' ? '#ff4444' : '#666';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        font-weight: bold;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Track progress function
function trackProgress(courseId, action) {
    // This would normally save to a database or localStorage
    const progressData = {
        courseId,
        action,
        timestamp: new Date().toISOString(),
        userId: 'demo-user' // In real app, get from authentication
    };
    
    console.log('Progress tracked:', progressData);
    
    // Show progress notification
    let message = '';
    switch(action) {
        case 'course_started':
            message = 'Course started! Progress saved.';
            break;
        case 'video_played':
            message = 'Video progress saved!';
            break;
        case 'lesson_completed':
            message = 'Lesson completed! 🎉';
            break;
        default:
            message = 'Progress saved!';
    }
    
    showNotification(message);
}

// Add course to favorites (future feature)
function addToFavorites(courseId) {
    showNotification('Added to favorites! (Feature coming soon)', 'info');
}

// Share course function
function shareCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        if (navigator.share) {
            navigator.share({
                title: course.title,
                text: course.description,
                url: window.location.href
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href)
                .then(() => showNotification('Course link copied to clipboard!'))
                .catch(() => showNotification('Unable to copy link', 'error'));
        }
    }
}

// Filter courses by category (future enhancement)
function filterCourses(category) {
    let filteredCourses = courses;
    
    if (category !== 'all') {
        // This is a basic filter - in a real app, courses would have category fields
        filteredCourses = courses.filter(course => 
            course.title.toLowerCase().includes(category.toLowerCase())
        );
    }
    
    coursesGrid.innerHTML = '';
    filteredCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

// Initialize course progress tracking
function initProgressTracking() {
    // In a real application, this would load user progress from database
    const userProgress = {
        completedCourses: [],
        currentCourse: null,
        totalWatchTime: 0,
        certificates: []
    };
    
    return userProgress;
}

// Simulate enrollment process
function enrollCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        // Simulate payment/enrollment process
        showNotification(`Enrolling in "${course.title}"...`, 'info');
        
        setTimeout(() => {
            showNotification(`Successfully enrolled in "${course.title}"! 🎉`);
            // After enrollment, automatically start watching
            setTimeout(() => watchCourse(courseId), 1000);
        }, 2000);
    }
}

// Add dynamic CSS animations
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes progress {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 100%; }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .course-card:hover .course-image {
            animation: pulse 0.6s ease;
        }
        
        .feature-card:hover .feature-icon {
            animation: pulse 0.6s ease;
        }
    `;
    document.head.appendChild(style);
}

// Handle course rating
function rateCourse(courseId, rating) {
    showNotification(`Thank you for rating this course ${rating} stars!`);
    // In real app, save rating to database
}

// Course completion handler
function completeCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        trackProgress(courseId, 'course_completed');
        showNotification(`Congratulations! You've completed "${course.title}"! 🏆`);
        
        // Simulate certificate generation
        setTimeout(() => {
            showNotification('Your certificate is ready for download! 📜', 'success');
        }, 2000);
    }
}

// Add course preview functionality
function previewCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        showNotification(`Loading preview for "${course.title}"...`, 'info');
        // In real app, show preview modal or redirect to preview page
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    init();
    addDynamicStyles();
    initProgressTracking();
    
    // Log successful initialization
    console.log('🚀 EduLearn Platform Loaded Successfully!');
    console.log('📚 Available Courses:', courses.length);
    console.log('🎨 Features: Responsive Design, Course Management, Video Player, Progress Tracking');
    console.log('🎯 Color Scheme: Gray, Black, Orange/Amber');
});

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        courses,
        searchCourses,
        watchCourse,
        trackProgress,
        enrollCourse
    };
}