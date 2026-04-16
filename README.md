# Entertainment Hub Blog

A modern, responsive entertainment blog built with HTML, CSS, and JavaScript.

## Features

### 🎬 Entertainment Content
- Movies news and reviews
- Music updates and artist spotlights
- Gaming news and releases
- TV show discussions
- Celebrity news and gossip

### 🎨 Modern Design
- Responsive layout that works on all devices
- Beautiful gradient color scheme
- Smooth animations and transitions
- Card-based content layout
- Mobile-friendly navigation

### ⚡ Interactive Features
- **Search**: Find articles by title, content, category, or author
- **Filter**: Browse by entertainment categories (Movies, Music, Games, TV Shows, Celebrity)
- **Dynamic Loading**: Load more articles with pagination
- **Post Modals**: Click "Read More" to view full articles
- **Like & Share**: Interactive engagement features
- **Contact Form**: Get in touch with the blog team
- **Newsletter**: Subscribe for updates

### 🛠️ Technical Features
- Clean, semantic HTML5 structure
- Modern CSS with flexbox and grid
- Vanilla JavaScript (no frameworks required)
- Component-based architecture
- SEO-friendly structure
- Fast loading performance

## Getting Started

### Prerequisites
- A modern web browser
- Local web server (optional, for development)

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Or run a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### Usage
- Browse articles by category using the filter buttons
- Search for specific content using the search bar
- Click "Read More" to view full articles
- Use the contact form to get in touch
- Subscribe to the newsletter for updates

## Project Structure

```
entertainment-blog/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and responsive design
├── script.js           # All JavaScript functionality
└── README.md           # This file
```

## Customization

### Adding New Articles
Edit the `blogPosts` array in `script.js` to add new articles:

```javascript
{
    id: 10,
    title: "Your Article Title",
    excerpt: "Brief description of your article...",
    category: "movies", // or "music", "games", "tv", "celebrity"
    author: "Author Name",
    date: "2024-04-16",
    image: "https://picsum.photos/seed/yourimage/400/200",
    readTime: "5 min read"
}
```

### Changing Colors
Modify the CSS variables in `styles.css`:
- Primary gradient: `#667eea` to `#764ba2`
- Accent color: `#ffd700` (gold)
- Text colors and backgrounds

### Adding Categories
1. Add new category to filter buttons in `index.html`
2. Update the `filterPosts()` function in `script.js`
3. Add corresponding CSS styling if needed

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is open source and available under the [MIT License](LICENSE).

## Contact
- Email: info@entertainmenthub.com
- GitHub: [@KarenZita01](https://github.com/KarenZita01)

---

Built with ❤️ for entertainment enthusiasts everywhere!
