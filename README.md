Mani's Portfolio 🚀
Full-Stack Developer | Oracle SQL & Java Specialist
A professional Single Page Application (SPA) designed to showcase a transition from enterprise backend systems to modern frontend architecture. This portfolio highlights expertise in the MERN stack, database management, and responsive design.

🛠️ Development Process
Core Technologies
Frontend: React.js with Vite for optimized Hot Module Replacement (HMR).

State Management: Advanced use of useReducer and Context API for complex logic (e.g., E-commerce cart).

Form Handling: react-hook-form for efficient, validated user input in the Contact and Registration sections.

Navigation: react-scroll for a seamless, smooth-scrolling SPA experience.

Key Features
About Me: A professional bio bridging experience in JBoss, JSP, and Oracle SQL with modern React development.

Technical Toolbox: A categorized display of skills including Java, SQL Developer, and Postman.

Project Showcase: Interactive cards featuring a Recipe Book, Movie Explorer, and Shopping Cart.

Responsive Design: A mobile-first approach ensuring compatibility across all device sizes.

🚀 Deployment
The application is deployed using Vercel for its robust CI/CD pipeline and automated production builds.

Build & Verification
Production Build: Generated via npm run build to minify JavaScript and CSS for faster rendering.

Local Verification: Tested the production folder using npx serve to ensure all assets loaded correctly.

Hosting: Connected the GitHub repository to Vercel for automatic deployment on every "push".

SSL: Secured with an automated SSL certificate for professional-grade security.

🧠 Challenges & Solutions

1. Library Resolution Errors
   Challenge: Encountered Failed to resolve import "react-scroll" during the initial build phase.

Solution: Identified missing dependencies in package.json and resolved them by running npm install react-scroll react-hook-form.

2. UI Visibility & Contrast
   Challenge: The "Technical Toolbox" badges had font colors matching the background, rendering the text invisible.

Solution: Implemented explicit style overrides in App.jsx to force white text contrast against the dark section background.

3. DOM Autocomplete Warnings
   Challenge: Browser console warnings regarding missing autocomplete attributes on password fields.

Solution: Added autoComplete="current-password" to input elements to improve UX and comply with browser best practices.

📁 How to Run Locally
Clone the repository: git clone https://github.com/YOUR_USERNAME/mani-portfolio.git.

Install dependencies: npm install.

Start the development server: npm run dev.
