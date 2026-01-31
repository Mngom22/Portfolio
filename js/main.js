// =====================================================
// Project Data
// =====================================================
const projects = [
  {
    id: 1,
    title: 'EduConnect — Learning Platform',
    desc: 'Full-featured e-learning platform with course management, video streaming, and progress tracking. Built with React, Node.js, MongoDB, and integrated CI/CD pipeline.',
    tech: ['react', 'node', 'fullstack'],
    img: 'images/educon.png',
    github: 'https://github.com/woozniakJr/DevOps_Workflow',
    live: 'https://github.com/woozniakJr/DevOps_Workflow',
    longDesc: 'EduConnect is a comprehensive learning management system that enables instructors to create and manage courses while students can enroll, watch videos, complete assignments, and track their progress. Features include real-time chat, discussion forums, and automated grading.',
    features: [
      'User authentication & authorization',
      'Video streaming with progress tracking',
      'Interactive quizzes and assignments',
      'Real-time chat and forums',
      'Payment integration',
      'Admin dashboard with analytics'
    ]
  },
  {
    id: 2,
    title: 'Dashboard — System Monitoring',
    desc: 'Real-time monitoring dashboard using Prometheus & Grafana with Docker Compose. Tracks system metrics, performance, and alerts with beautiful visualizations.',
    tech: ['devops'],
    img: 'images/grafana.png',
    github: 'https://github.com/woozniakJr/DevOps_Workflow',
    live: 'https://github.com/woozniakJr/DevOps_Workflow',
    longDesc: 'A comprehensive monitoring solution that collects, stores, and visualizes system metrics in real-time. Perfect for DevOps teams to track application health and performance.',
    features: [
      'Real-time metrics collection',
      'Custom alerting rules',
      'Beautiful Grafana dashboards',
      'Docker containerization',
      'Automated setup scripts',
      'Multi-server monitoring'
    ]
  },
  {
    id: 3,
    title: 'Blog API',
    desc: 'RESTful API built with Node.js, Express, and MySQL. Includes authentication, CRUD operations, image uploads, and comprehensive API documentation.',
    tech: ['node'],
    img: 'images/api.jpg',
    github: 'https://github.com/woozniakJr/DevOps_Workflow',
    live: 'https://github.com/woozniakJr/DevOps_Workflow',
    longDesc: 'A scalable and secure blog API with advanced features like role-based access control, rate limiting, and full-text search capabilities.',
    features: [
      'JWT authentication',
      'CRUD operations for posts',
      'Image upload with optimization',
      'Full-text search',
      'Rate limiting & security',
      'Swagger documentation'
    ]
  },
  
  {
    id: 6,
    title: 'CI/CD Pipeline',
    desc: 'Automated deployment pipeline using GitHub Actions, Docker, and AWS. Includes testing, security scanning, and zero-downtime deployments.',
    tech: ['devops'],
    img: 'images/docker.svg',
    github: 'https://github.com/woozniakJr/DevOps_Workflow',
    live: 'https://github.com/woozniakJr/DevOps_Workflow',
    longDesc: 'A production-ready CI/CD pipeline template that automates the entire software delivery process from code commit to production deployment.',
    features: [
      'Automated testing',
      'Security vulnerability scanning',
      'Docker containerization',
      'AWS deployment',
      'Rollback capabilities',
      'Slack notifications'
    ]
  }
];

// =====================================================
// DOM Elements
// =====================================================
const cardsEl = document.getElementById('cards');
const techFilter = document.getElementById('techFilter');
const searchInput = document.getElementById('search');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const buildTime = document.getElementById('buildTime');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');

// =====================================================
// Initialize
// =====================================================
function init() {
  
  renderCards(projects);
  setupEventListeners();
  loadThemePreference();
}

// =====================================================
// Event Listeners
// =====================================================
function setupEventListeners() {
  if (techFilter) techFilter.addEventListener('change', applyFilters);
  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', handleModalOverlayClick);
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);
  
  document.addEventListener('keydown', handleKeyPress);
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
  }
  
  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', handleSmoothScroll);
  });
}

// =====================================================
// Render Cards
// =====================================================
function renderCards(list) {
  if (list.length === 0) {
    cardsEl.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem;">
        <p style="font-size: 1.5rem; color: var(--text-secondary);">No projects found matching your criteria.</p>
        <button class="btn btn-outline" onclick="resetFilters()" style="margin-top: 1rem;">Reset Filters</button>
      </div>
    `;
    return;
  }
  
  cardsEl.innerHTML = '';
  
  list.forEach((project, index) => {
    const article = document.createElement('article');
    article.className = 'card reveal';
    article.style.animationDelay = `${index * 0.1}s`;
    
    article.innerHTML = `
      <div class="thumb">
        <img src="${project.img}" alt="${project.title}" loading="lazy"/>
      </div>
      <h4>${project.title}</h4>
      <p>${project.desc}</p>
      <div class="meta">
        <div class="tags">
          ${project.tech.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="actions">
        <button class="action" data-id="${project.id}" aria-label="View ${project.title} details">
          Details
        </button>
        <a class="action" href="${project.live}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} live">
          Live Demo
        </a>
      </div>
    `;
    
    // Add hover tilt effect
    article.addEventListener('mousemove', handleCardTilt);
    article.addEventListener('mouseleave', handleCardReset);
    
    cardsEl.appendChild(article);
  });
  
  attachDetailsListeners();
  revealOnScroll();
}

// =====================================================
// Card Interactions
// =====================================================
function handleCardTilt(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  
  card.style.transform = `
    perspective(1000px) 
    translateY(-8px) 
    rotateX(${-y * 8}deg) 
    rotateY(${x * 8}deg)
    scale(1.02)
  `;
}

function handleCardReset(e) {
  e.currentTarget.style.transform = '';
}

// =====================================================
// Modal Functions
// =====================================================
function attachDetailsListeners() {
  document.querySelectorAll('.action[data-id]').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.currentTarget.dataset.id);
      const project = projects.find(p => p.id === id);
      if (project) openModal(project);
    });
  });
}

function openModal(project) {
  modalContent.innerHTML = `
    <h2 style="font-size: 2rem; margin-bottom: 1rem;">${project.title}</h2>
    <img src="${project.img}" 
         style="width: 100%; max-height: 400px; object-fit: cover; border-radius: var(--radius-lg); margin-bottom: 1.5rem;"
         alt="${project.title}"/>
    
    <div style="margin-bottom: 1.5rem;">
      <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem;">About This Project</h3>
      <p style="color: var(--text-secondary); line-height: 1.7;">${project.longDesc || project.desc}</p>
    </div>
    
    ${project.features ? `
      <div style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem;">Key Features</h3>
        <ul style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 0.75rem; list-style: none; padding: 0;">
          ${project.features.map(feature => `
            <li style="padding: 0.5rem; background: var(--glass); border-radius: var(--radius-sm); border: 1px solid var(--border);">
              <span style="color: var(--accent-light); margin-right: 0.5rem;">✓</span>
              <span style="color: var(--text-secondary);">${feature}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    ` : ''}
    
    <div style="margin-bottom: 1.5rem;">
      <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem;">Technologies Used</h3>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        ${project.tech.map(tech => `<span class="tag">${tech}</span>`).join('')}
      </div>
    </div>
    
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <a class="btn btn-primary" href="${project.github}" target="_blank" rel="noopener noreferrer">
        View Code
      </a>
      <a class="btn btn-outline" href="${project.live}" target="_blank" rel="noopener noreferrer">
        Live Demo
      </a>
    </div>
  `;
  
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function handleModalOverlayClick(e) {
  if (e.target === modal || e.target.classList.contains('modal-overlay')) {
    closeModal();
  }
}

// =====================================================
// Filters
// =====================================================
function applyFilters() {
  const tech = techFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  let filtered = projects.slice();
  
  if (tech !== 'all') {
    filtered = filtered.filter(p => p.tech.includes(tech));
  }
  
  if (query) {
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.desc.toLowerCase().includes(query) ||
      p.tech.some(t => t.toLowerCase().includes(query))
    );
  }
  
  renderCards(filtered);
}

function resetFilters() {
  techFilter.value = 'all';
  searchInput.value = '';
  renderCards(projects);
}

// =====================================================
// Scroll Reveal Animation
// =====================================================
function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  elements.forEach(el => observer.observe(el));
}

// =====================================================
// =====================================================
// Theme Toggle
// =====================================================
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Update icon
  const icon = themeToggle.querySelector('.theme-icon');
  if (icon) {
    icon.textContent = newTheme === 'dark' ? '🌙' : '☀️';
  }
}

function loadThemePreference() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  const icon = themeToggle.querySelector('.theme-icon');
  if (icon) {
    icon.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
  }
}

// =====================================================
// Contact Form
// =====================================================
function handleContactSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message')
  };
  
  // Simulate form submission
  showNotification(`Thanks ${data.name}! Your message has been received. I'll get back to you soon! 🚀`, 'success');
  contactForm.reset();
  
  // In a real application, you would send this to your backend:
  // fetch('/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // })
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: var(--card);
    color: var(--text);
    padding: 1rem 1.5rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    box-shadow: 0 10px 40px var(--shadow-strong);
    z-index: 1001;
    animation: slideUp 0.3s ease;
    max-width: 400px;
  `;
  
  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 0.75rem;">
      <span style="font-size: 1.5rem;">${type === 'success' ? '✅' : 'ℹ️'}</span>
      <p style="margin: 0; color: var(--text-secondary);">${message}</p>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// =====================================================
// Keyboard Navigation
// =====================================================
function handleKeyPress(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
}

// =====================================================
// Smooth Scroll
// =====================================================
function handleSmoothScroll(e) {
  e.preventDefault();
  const targetId = e.currentTarget.getAttribute('href');
  
  if (targetId.startsWith('#')) {
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
}

// =====================================================
// Mobile Menu
// =====================================================
function toggleMobileMenu() {
  const nav = document.querySelector('.nav');
  const isOpen = nav.style.display === 'flex';
  
  if (isOpen) {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '100%';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.background = 'var(--card)';
    nav.style.padding = '1rem';
    nav.style.borderTop = '1px solid var(--border)';
  }
}

// =====================================================
// Progressive Enhancement
// =====================================================
if ('loading' in HTMLImageElement.prototype) {
  document.querySelectorAll('img').forEach(img => {
    img.setAttribute('loading', 'lazy');
  });
}

// Expose projects to window for debugging
window.__PROJECTS = projects;
window.resetFilters = resetFilters;

// =====================================================
// Initialize App
// =====================================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Add fadeOut animation to CSS if not present
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(10px); }
  }
`;
document.head.appendChild(style);

// Handle unhandled promise rejections (from browser extensions, etc.)
window.addEventListener('unhandledrejection', (event) => {
  // Ignore errors from message port closures (browser extensions)
  if (event.reason?.message?.includes('message port closed')) {
    event.preventDefault();
  }
});