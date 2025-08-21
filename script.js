// Sample movie/anime data
const moviesData = [
    {
        id: 1,
        title: "Inception",
        year: 2010,
        genre: "action",
        rating: 4.8,
        poster: "https://picsum.photos/seed/inception/300/450.jpg",
        description: "A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a C.E.O.",
        trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
        id: 2,
        title: "The Dark Knight",
        year: 2008,
        genre: "action",
        rating: 4.9,
        poster: "https://picsum.photos/seed/darkknight/300/450.jpg",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        id: 3,
        title: "Parasite",
        year: 2019,
        genre: "drama",
        rating: 4.7,
        poster: "https://picsum.photos/seed/parasite/300/450.jpg",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        trailer: "https://www.youtube.com/embed/5xH0HfJHsaY"
    },
    {
        id: 4,
        title: "Your Name",
        year: 2016,
        genre: "anime",
        rating: 4.6,
        poster: "https://picsum.photos/seed/yourname/300/450.jpg",
        description: "Two teenagers share a profound, magical connection upon discovering they are swapping bodies. Things manage to become even more complicated when the boy and girl decide to meet in person.",
        trailer: "https://www.youtube.com/embed/xU1jPr4D-xM"
    },
    {
        id: 5,
        title: "The Hangover",
        year: 2009,
        genre: "comedy",
        rating: 4.2,
        poster: "https://picsum.photos/seed/hangover/300/450.jpg",
        description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing. They make their way around the city in order to find their friend before his wedding.",
        trailer: "https://www.youtube.com/embed/vhFVz34QkVU"
    },
    {
        id: 6,
        title: "Spirited Away",
        year: 2001,
        genre: "anime",
        rating: 4.8,
        poster: "https://picsum.photos/seed/spirited/300/450.jpg",
        description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
        trailer: "https://www.youtube.com/embed/ByXuk9QqQkk"
    },
    {
        id: 7,
        title: "Pulp Fiction",
        year: 1994,
        genre: "drama",
        rating: 4.7,
        poster: "https://picsum.photos/seed/pulpfiction/300/450.jpg",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY"
    },
    {
        id: 8,
        title: "Superbad",
        year: 2007,
        genre: "comedy",
        rating: 4.0,
        poster: "https://picsum.photos/seed/superbad/300/450.jpg",
        description: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.",
        trailer: "https://www.youtube.com/embed/MNpoTxeydiY"
    },
    {
        id: 9,
        title: "Avengers: Endgame",
        year: 2019,
        genre: "action",
        rating: 4.5,
        poster: "https://picsum.photos/seed/endgame/300/450.jpg",
        description: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
        trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
    },
    {
        id: 10,
        title: "Demon Slayer: Mugen Train",
        year: 2020,
        genre: "anime",
        rating: 4.7,
        poster: "https://picsum.photos/seed/demonslayer/300/450.jpg",
        description: "After his family was brutally murdered and his sister turned into a demon, Tanjiro Kamado's journey as a demon slayer began.",
        trailer: "https://www.youtube.com/embed/VQGCKyvzIM4"
    },
    {
        id: 11,
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "drama",
        rating: 4.9,
        poster: "https://picsum.photos/seed/shawshank/300/450.jpg",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
    },
    {
        id: 12,
        title: "Step Brothers",
        year: 2008,
        genre: "comedy",
        rating: 3.9,
        poster: "https://picsum.photos/seed/stepbrothers/300/450.jpg",
        description: "Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.",
        trailer: "https://www.youtube.com/embed/Xe7tGgZ5uyQ"
    }
];

// Featured movies (first 4 movies)
const featuredMovies = moviesData.slice(0, 4);

// DOM Elements
const movieGrid = document.querySelector('.movie-grid');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const modal = document.getElementById('movie-modal');
const closeModalBtn = document.querySelector('.close-modal');
const carouselTrack = document.querySelector('.carousel-track');
const carouselIndicators = document.querySelector('.carousel-indicators');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Current carousel index
let currentSlide = 0;

// Initialize the app
function init() {
    // Load theme preference
    loadThemePreference();
    
    // Render featured carousel
    renderCarousel();
    
    // Render movie grid
    renderMovies(moviesData);
    
    // Set up event listeners
    setupEventListeners();
}

// Render featured carousel
function renderCarousel() {
    // Clear existing content
    carouselTrack.innerHTML = '';
    carouselIndicators.innerHTML = '';
    
    // Add carousel items
    featuredMovies.forEach((movie, index) => {
        const carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item';
        carouselItem.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="carousel-caption">
                <h3>${movie.title} (${movie.year})</h3>
                <div class="movie-rating">${generateStars(movie.rating)}</div>
            </div>
        `;
        carouselTrack.appendChild(carouselItem);
        
        // Add indicator
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.addEventListener('click', () => goToSlide(index));
        carouselIndicators.appendChild(indicator);
    });
}

// Render movie grid
function renderMovies(movies) {
    // Clear existing content
    movieGrid.innerHTML = '';
    
    // Add movie cards
    movies.forEach((movie, index) => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-rating">${generateStars(movie.rating)}</div>
                <button class="details-btn" data-id="${movie.id}">Details</button>
            </div>
        `;
        movieGrid.appendChild(movieCard);
        
        // Add fade-in animation with delay
        setTimeout(() => {
            movieCard.style.opacity = '1';
        }, 100 * index);
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const movieId = parseInt(e.target.getAttribute('data-id'));
            openMovieModal(movieId);
        });
    });
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<span>⭐</span>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<span>✨</span>';
    }
    
    return starsHTML;
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Modal close
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Carousel controls
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Auto-advance carousel
    setInterval(nextSlide, 5000);
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredMovies = moviesData.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) || 
        movie.genre.toLowerCase().includes(searchTerm)
    );
    renderMovies(filteredMovies);
}

// Handle filter
function handleFilter(e) {
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter movies
    const filter = e.target.getAttribute('data-filter');
    if (filter === 'all') {
        renderMovies(moviesData);
    } else {
        const filteredMovies = moviesData.filter(movie => movie.genre === filter);
        renderMovies(filteredMovies);
    }
}

// Theme toggle
function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('light-mode')) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// Load theme preference
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    }
}

// Open movie modal
function openMovieModal(movieId) {
    const movie = moviesData.find(m => m.id === movieId);
    if (!movie) return;
    
    // Populate modal content
    document.querySelector('.modal-poster').innerHTML = `<img src="${movie.poster}" alt="${movie.title}">`;
    document.querySelector('.modal-title').textContent = movie.title;
    document.querySelector('.modal-year').textContent = movie.year;
    document.querySelector('.modal-rating').innerHTML = generateStars(movie.rating);
    document.querySelector('.modal-genre').textContent = movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1);
    document.querySelector('.modal-description').textContent = movie.description;
    document.querySelector('.trailer-container').innerHTML = `<iframe src="${movie.trailer}" frameborder="0" allowfullscreen></iframe>`;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Carousel functions
function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % featuredMovies.length;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + featuredMovies.length) % featuredMovies.length;
    updateCarousel();
}

function updateCarousel() {
    // Update track position
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);