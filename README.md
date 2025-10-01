# Catchify
A fun and addictive HTML5 fruit-catching game built with vanilla JavaScript and Canvas API. Catch falling fruits with your basket while avoiding letting them hit the ground in this colorful, animated browser game.

🎮 Game Features
Interactive Gameplay: Use arrow keys or touch controls to move your basket and catch falling fruits

Progressive Difficulty: Game speed increases as you level up, with faster fruit drops and shorter spawn intervals

Multiple Fruit Types: Catch apples, oranges, bananas, grapes, strawberries, and kiwis, each with different point values

Lives System: Start with 3 lives - lose one for each fruit that hits the ground

Responsive Design: Works on both desktop and mobile devices with touch support

Animated Background: Beautiful gradient background with floating bubble effects

Loading Screen: Smooth asset loading with progress indication

Game Over Screen: Displays final score with restart functionality

🚀 Getting Started
Prerequisites
Modern web browser (Chrome, Firefox, Safari, Edge)

Local web server (for file loading - recommended but not required)

Installation
Clone the repository

bash
git clone https://github.com/yourusername/catchify-twist-game.git
cd catchify-twist-game
Set up the file structure

text
catchify-twist-game/
├── index.html
├── style.css
├── script.js
└── images/
    ├── apple.webp
    ├── orange.jpg
    ├── banana.webp
    ├── grape.png
    ├── strawberry.webp
    ├── kiwi.webp
    └── basket.jpeg
Add game assets

Place fruit images in the images/ folder

Ensure image files match the names referenced in the code

Recommended image size: 40x40 pixels for optimal performance

Launch the game

Open index.html in your web browser

For best performance, serve via local web server:

bash
# Python 3
python -m http.server 8000

# Node.js (if you have http-server installed)
npx http-server
🎯 How to Play
Starting: Press SPACE key or touch the screen to begin

Movement:

Desktop: Use LEFT and RIGHT arrow keys

Mobile: Touch left or right side of the screen

Objective: Catch falling fruits in your basket

Scoring: Different fruits give different points:

Banana: 5 points

Apple: 10 points

Orange: 15 points

Grape: 20 points

Strawberry: 25 points

Kiwi: 30 points

Lives: You lose a life when a fruit hits the ground

Level Up: Every 200 points, the game speed increases

🛠️ Technical Details
Technologies Used
HTML5: Game structure and Canvas element

CSS3: Animations, gradients, and responsive design

JavaScript (ES6+): Game logic, collision detection, and rendering

Canvas API: 2D graphics rendering and animation

Key Features Implementation
Game Loop: Uses requestAnimationFrame for smooth 60fps gameplay

Collision Detection: Bounding box collision system for fruit catching

Asset Management: Dynamic image loading with fallback graphics

Mobile Support: Touch event handling for cross-platform compatibility

Performance Optimization: Efficient object pooling and memory management

Browser Compatibility
Chrome 60+

Firefox 55+

Safari 12+

Edge 79+
