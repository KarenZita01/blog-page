// Sample blog posts data
const blogPosts = [
    {
        id: 1,
        title: "Marvel's Latest Blockbuster Shatters Box Office Records",
        excerpt: "The newest Marvel superhero movie has taken the world by storm, breaking opening weekend records and receiving critical acclaim from fans and critics alike.",
        category: "movies",
        author: "Sarah Johnson",
        date: "2024-04-15",
        image: "https://picsum.photos/seed/marvel/400/200",
        readTime: "5 min read"
    },
    {
        id: 2,
        title: "Taylor Swift Announces World Tour 2024",
        excerpt: "Global superstar Taylor Swift has revealed dates for her upcoming world tour, promising an unforgettable experience for fans across continents.",
        category: "music",
        author: "Mike Chen",
        date: "2024-04-14",
        image: "https://picsum.photos/seed/taylor/400/200",
        readTime: "3 min read"
    },
    {
        id: 3,
        title: "GTA VI Trailer Breaks YouTube Records",
        excerpt: "Rockstar Games' latest Grand Theft Auto VI trailer has become the most-watched gaming video in YouTube's history, generating massive hype.",
        category: "games",
        author: "Alex Rivera",
        date: "2024-04-13",
        image: "https://picsum.photos/seed/gta/400/200",
        readTime: "4 min read"
    },
    {
        id: 4,
        title: "Stranger Things Final Season Confirmed",
        excerpt: "Netflix has officially confirmed that the upcoming season of Stranger Things will be the series finale, promising to wrap up all storylines.",
        category: "tv",
        author: "Emma Wilson",
        date: "2024-04-12",
        image: "https://picsum.photos/seed/stranger/400/200",
        readTime: "6 min read"
    },
    {
        id: 5,
        title: "Oscar Winners 2024: Complete List and Highlights",
        excerpt: "The 96th Academy Awards celebrated the best in cinema, with surprise wins and emotional moments that captivated audiences worldwide.",
        category: "movies",
        author: "David Brown",
        date: "2024-04-11",
        image: "https://picsum.photos/seed/oscar/400/200",
        readTime: "8 min read"
    },
    {
        id: 6,
        title: "Beyoncé's Renaissance Tour Becomes Highest-Grossing Ever",
        excerpt: "Beyoncé has made history with her Renaissance tour, breaking records and delivering spectacular performances that redefine live entertainment.",
        category: "music",
        author: "Lisa Anderson",
        date: "2024-04-10",
        image: "https://picsum.photos/seed/beyonce/400/200",
        readTime: "5 min read"
    },
    {
        id: 7,
        title: "The Last of Us Season 2: Everything We Know",
        excerpt: "HBO's hit series returns with new challenges, characters, and emotional storylines that promise to surpass the first season's success.",
        category: "tv",
        author: "Chris Taylor",
        date: "2024-04-09",
        image: "https://picsum.photos/seed/lastofus/400/200",
        readTime: "7 min read"
    },
    {
        id: 8,
        title: "Celebrity Couples Who Redefined Relationship Goals",
        excerpt: "From power duos to unlikely pairings, these celebrity couples have shown us what love looks like in the spotlight.",
        category: "celebrity",
        author: "Jessica Martinez",
        date: "2024-04-08",
        image: "https://picsum.photos/seed/couples/400/200",
        readTime: "4 min read"
    },
    {
        id: 9,
        title: "PlayStation 5 Pro: Next-Gen Gaming Revolution",
        excerpt: "Sony's upcoming console upgrade promises enhanced performance, ray tracing, and a gaming experience like never before.",
        category: "games",
        author: "Ryan Cooper",
        date: "2024-04-07",
        image: "https://picsum.photos/seed/ps5/400/200",
        readTime: "6 min read"
    }
];

// Global variables
let currentPosts = [...blogPosts];
let displayedPosts = 6;
let currentFilter = 'all';

// DOM elements
const blogPostsContainer = document.getElementById('blogPosts');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterButtons = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');
const contactModal = document.getElementById('contactModal');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.querySelector('.newsletter-form');
const modalClose = document.querySelector('.close');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderPosts();
    setupEventListeners();
});

// Render blog posts
function renderPosts(posts = currentPosts, append = false) {
    const postsToRender = posts.slice(0, displayedPosts);
    const postsHTML = postsToRender.map(post => createPostHTML(post)).join('');
    
    if (append) {
        blogPostsContainer.innerHTML += postsHTML;
    } else {
        blogPostsContainer.innerHTML = postsHTML;
    }
    
    // Hide load more button if all posts are displayed
    if (displayedPosts >= posts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Create HTML for a single post
function createPostHTML(post) {
    return `
        <article class="blog-card" data-category="${post.category}">
            <img src="${post.image}" alt="${post.title}" class="blog-image">
            <div class="blog-content">
                <span class="blog-category">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <div class="blog-author">
                        <i class="fas fa-user"></i>
                        <span>${post.author}</span>
                    </div>
                    <div class="blog-date">
                        <i class="fas fa-clock"></i>
                        <span>${post.readTime}</span>
                    </div>
                </div>
                <a href="#" class="read-more" data-post-id="${post.id}">Read More →</a>
            </div>
        </article>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navList.classList.toggle('active');
    });
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            navList.classList.remove('active');
            
            // Smooth scroll to section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.category;
            filterPosts();
        });
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', function() {
        displayedPosts += 3;
        renderPosts(currentPosts, true);
    });
    
    // Contact modal
    const contactLink = document.querySelector('a[href="#contact"]');
    if (contactLink) {
        contactLink.addEventListener('click', function(e) {
            e.preventDefault();
            contactModal.style.display = 'block';
        });
    }
    
    modalClose.addEventListener('click', function() {
        contactModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === contactModal) {
            contactModal.style.display = 'none';
        }
    });
    
    // Contact form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        showNotification('Message sent successfully! We\'ll get back to you soon.');
        this.reset();
        contactModal.style.display = 'none';
    });
    
    // Newsletter form submission
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // Simulate newsletter subscription
        showNotification('Thank you for subscribing! Check your email for confirmation.');
        this.reset();
    });
    
    // Read more links
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('read-more')) {
            e.preventDefault();
            const postId = e.target.dataset.postId;
            const post = blogPosts.find(p => p.id == postId);
            if (post) {
                showPostDetail(post);
            }
        }
    });
}

// Search functionality
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        currentPosts = [...blogPosts];
    } else {
        currentPosts = blogPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.category.toLowerCase().includes(searchTerm) ||
            post.author.toLowerCase().includes(searchTerm)
        );
    }
    
    displayedPosts = 6;
    renderPosts();
    
    if (currentPosts.length === 0) {
        blogPostsContainer.innerHTML = '<div class="no-results"><h3>No articles found</h3><p>Try searching with different keywords.</p></div>';
        loadMoreBtn.style.display = 'none';
    }
}

// Filter posts by category
function filterPosts() {
    if (currentFilter === 'all') {
        currentPosts = [...blogPosts];
    } else {
        currentPosts = blogPosts.filter(post => post.category === currentFilter);
    }
    
    displayedPosts = 6;
    renderPosts();
}

// Show post detail (modal or expanded view)
function showPostDetail(post) {
    const modalHTML = `
        <div class="post-detail-modal">
            <div class="post-detail-content">
                <span class="close-detail">&times;</span>
                <img src="${post.image}" alt="${post.title}" class="post-detail-image">
                <div class="post-detail-body">
                    <span class="blog-category">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
                    <h2>${post.title}</h2>
                    <div class="post-detail-meta">
                        <span><i class="fas fa-user"></i> ${post.author}</span>
                        <span><i class="fas fa-calendar"></i> ${new Date(post.date).toLocaleDateString()}</span>
                        <span><i class="fas fa-clock"></i> ${post.readTime}</span>
                    </div>
                    <div class="post-detail-text">
                        <p>${post.excerpt}</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                    </div>
                    <div class="post-detail-actions">
                        <button class="like-btn"><i class="fas fa-heart"></i> Like</button>
                        <button class="share-btn"><i class="fas fa-share"></i> Share</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    
    // Close modal functionality
    const closeBtn = modalContainer.querySelector('.close-detail');
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(modalContainer);
    });
    
    modalContainer.addEventListener('click', function(e) {
        if (e.target === modalContainer.querySelector('.post-detail-modal')) {
            document.body.removeChild(modalContainer);
        }
    });
    
    // Like and share functionality
    const likeBtn = modalContainer.querySelector('.like-btn');
    likeBtn.addEventListener('click', function() {
        this.classList.toggle('liked');
        const icon = this.querySelector('i');
        if (this.classList.contains('liked')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            showNotification('Article liked!');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    });
    
    const shareBtn = modalContainer.querySelector('.share-btn');
    shareBtn.addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.excerpt,
                url: window.location.href
            });
        } else {
            showNotification('Link copied to clipboard!');
        }
    });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .no-results {
        text-align: center;
        padding: 3rem;
        color: #666;
    }
    
    .no-results h3 {
        margin-bottom: 1rem;
        color: #333;
    }
    
    .post-detail-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        animation: fadeIn 0.3s ease;
    }
    
    .post-detail-content {
        background: white;
        max-width: 800px;
        max-height: 90vh;
        overflow-y: auto;
        border-radius: 15px;
        position: relative;
        animation: slideIn 0.3s ease;
    }
    
    .post-detail-image {
        width: 100%;
        height: 300px;
        object-fit: cover;
        border-radius: 15px 15px 0 0;
    }
    
    .post-detail-body {
        padding: 2rem;
    }
    
    .post-detail-meta {
        display: flex;
        gap: 1rem;
        margin: 1rem 0;
        color: #666;
        font-size: 0.9rem;
    }
    
    .post-detail-text {
        line-height: 1.8;
        margin: 1.5rem 0;
    }
    
    .post-detail-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .like-btn, .share-btn {
        padding: 10px 20px;
        border: 2px solid #667eea;
        background: white;
        color: #667eea;
        border-radius: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 500;
    }
    
    .like-btn:hover, .share-btn:hover {
        background: #667eea;
        color: white;
    }
    
    .like-btn.liked {
        background: #e74c3c;
        border-color: #e74c3c;
        color: white;
    }
    
    .close-detail {
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 30px;
        cursor: pointer;
        color: white;
        background: rgba(0,0,0,0.5);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s ease;
    }
    
    .close-detail:hover {
        background: rgba(0,0,0,0.8);
    }
    
    @media (max-width: 768px) {
        .post-detail-content {
            margin: 1rem;
            max-height: 95vh;
        }
        
        .post-detail-body {
            padding: 1.5rem;
        }
        
        .post-detail-meta {
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .post-detail-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(style);
