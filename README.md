# Canvas Circle Collision Simulation

## 🎯 Overview
Interactive HTML5 Canvas demonstration of circle physics simulations. Features three side-by-side canvases showing progressive complexity:

1. **Movimiento** - Basic random movement with wall bouncing
2. **Colisión** - Movement + visual collision detection (circles turn white on overlap)
3. **Rebote** - Full elastic collisions with separation, realistic velocity exchange, and bounce physics

Control the number of circles (1-50) with a global slider. Educational demo for understanding Canvas 2D, collision detection, and physics simulation.

**Author**: Laura Dayren Elizalde Morales - ISC

## 🚀 Quick Start
1. Open `index.html` in any modern web browser
2. Adjust the slider to change circle count
3. Watch the real-time physics simulations!

No build tools or servers required - pure vanilla HTML/CSS/JavaScript.

## 📁 Project Structure
```
.
├── index.html          # Main page with 3 canvases + controls
├── assets/
│   ├── css/
│   │   └── styles.css  # Dark theme + canvas styling
│   └── js/
│       ├── main.js         # Basic movement (Canvas 1)
│       ├── main_colision.js # Collision detection (Canvas 2)
│       └── main_rebote.js   # Full physics + bounce (Canvas 3)
└── README.md           # This file
```

## ✨ Features
- **Responsive Design**: Bootstrap grid + mobile-friendly canvases
- **Real-time Controls**: Slider updates all 3 simulations instantly
- **Visual Feedback**:
  - Collision canvas: Circles flash white on overlap
  - Bounce canvas: Cyan highlight + perfect elastic collision physics
- **Performance**: Smooth 60fps animations even at 50 circles
- **Random Colors**: HSL-based vibrant circle colors

## 🎨 Physics Implementation Highlights

### Canvas 1 (main.js) - Basic Movement
```
- Random initial positions/velocities
- Wall collision: reverse velocity component
```

### Canvas 2 (main_colision.js) - Visual Detection
```
- Circle-circle distance <= r1 + r2
- Visual highlight (no physics response)
```

### Canvas 3 (main_rebote.js) - Full Elastic Collision
```
1. **Separation**: Push apart overlapping circles proportionally
2. **Impulse Exchange**: Realistic velocity swap along collision normal
3. **Relative Velocity Check**: Only collide if approaching (dv · n < 0)
```

## 🔧 Tech Stack
- **HTML5 Canvas 2D Context**
- **Vanilla JavaScript** (ES6+)
- **Bootstrap 5.3** (responsive layout)
- **requestAnimationFrame** for smooth 60fps
- **HSL Colors** for vibrant random hues

## 📱 Browser Support
Works in all modern browsers (Chrome, Firefox, Safari, Edge). No WebGL or polyfills required.

## 🎓 Learning Outcomes
- Canvas animation loops
- Collision detection (distance-based)
- Physics: impulse response, collision normals
- Separation of concerns (3 isolated demos)
- Performance optimization (N≤50 circles)

## Future Improvements
- [ ] Circle mass variation
- [ ] Friction/drag forces
- [ ] Mouse interaction (grab/throw circles)
- [ ] Save/load circle configurations
- [ ] More physics types (gravity, etc.)

---

⭐ **Made with ❤️ for learning Canvas physics!**

