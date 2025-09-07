# Student Portal

A modern, responsive student portal modal that displays student information and progress reports with an interactive accordion interface.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## Features

- **Two-Screen Modal System**: Clean transition from student selection to detailed progress report
- **Interactive Accordion**: Click on any subject to expand and view detailed notes
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Modern UI**: Clean design with blue and black color scheme
- **Accessibility**: Keyboard navigation and ARIA labels
- **Smooth Animations**: Fade transitions and hover effects

## 🚀 Live Demo

[View Live Demo](https://kerby-medirect.github.io/student-portal/)

## Demo

The portal features Arthur Simpson (Grade 6) with the following subjects and grades:
- **Art**: A - Excellent
- **Social Studies**: C - Satisfactory
- **Language Arts**: B - Satisfactory
- **Physical Education**: B - Good
- **Science**: D - Needs Improvement
- **Math**: F - Unsatisfactory

## Usage

1. Click "Open Student Portal" to launch the modal
2. View the student selection screen with "Arthur Simpson"
3. Click "View Report" to see the detailed progress report
4. Click on any subject to expand and read detailed notes
5. Use the X button or ESC key to close the modal

## Technical Details

### Files Structure
```
student-portal/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with flexbox, transitions, and responsive design
- **JavaScript**: Modal functionality, accordion behavior, and accessibility features
- **Font Awesome**: Flat icons for UI elements

### Key Features Implementation

#### Modal System
- Fixed positioning with backdrop blur
- Perfect vertical centering using `transform: translateY(-50%)`
- Smooth fade-in animations

#### Accordion Functionality
- Click to expand/collapse subject details
- Smooth height transitions
- Icon rotation animations
- Only one item open at a time

#### Responsive Design
- Mobile-first approach
- Breakpoints at 768px
- Flexible layouts that adapt to screen size

#### Accessibility
- ARIA labels and roles
- Keyboard navigation (ESC, Enter, Space)
- Focus management
- Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Colors
The design uses a two-color palette:
- **Primary Blue**: `#007AFF` (buttons, accents, borders)
- **Dark Gray/Black**: `#1D1D1F` (text, hover states)

### Student Data
Student information is stored in JavaScript and can be easily modified in `script.js`:
- Student name and grade level
- Subject grades and performance levels
- Detailed notes for each subject

### Styling
All visual elements can be customized in `styles.css`:
- Modal dimensions and positioning
- Color scheme
- Typography
- Spacing and padding
- Animation timing

## Development

### Local Development

#### Option 1: Simple File Opening
1. Clone or download the project files
2. Open `index.html` in a web browser
3. No build process required - pure HTML, CSS, and JavaScript

#### Option 2: Local Server (Recommended)
```bash
# Clone the repository
git clone https://github.com/Kerby-Medirect/student-portal.git
cd student-portal

# Install dependencies (optional)
npm install

# Start local development server
npm run dev
# or
npm run serve
# or
npm start
```

The project will be available at `http://localhost:3000` (or port 8000 for Python server).

### Adding New Students
To add new students, modify the `studentData` object in `script.js`:

```javascript
const studentData = {
    name: 'STUDENT NAME',
    gradeLevel: 6,
    subjects: [
        {
            name: 'Subject Name',
            grade: 'A',
            performance: 'Excellent',
            note: 'Detailed note about student performance...'
        }
        // Add more subjects...
    ]
};
```

## License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Test your changes thoroughly
- Update documentation as needed
- Ensure accessibility standards are maintained

## Future Enhancements

- Multiple student selection
- Grade history tracking
- Export functionality
- Dark/light theme toggle
- Integration with student database
- Real-time grade updates
