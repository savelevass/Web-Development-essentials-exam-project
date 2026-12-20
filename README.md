# Web-Development-essentials-exam-project

Svetlana Saveleva — Visual Artist & Graphic Designer Portfolio

A responsive single-page portfolio website showcasing selected graphic design work by Oslo-based multidisciplinary designer Svetlana Saveleva. Built with semantic HTML5, CSS3 Flexbox, and JavaScript, the application implements the portfolio Figma prototype.

Features

• Hero Section (index.html): Editorial layout featuring a vertical rotated display heading (writing-mode: vertical-rl), layered portrait photography, and quick navigation links (My Projects, About me, Contact).
• Selected Projects Section: Alternating two-column project showcase on desktop and tablet that adapts to a stacked, alternating left/right layout on mobile, pairing project artwork with horizontal titles and behind-the-scenes creative process descriptions.
• About Me Section: Vertical rotated section title paired with studio photography, designer biography, and formal education history.
• Contact Section: Interactive inquiry form featuring an auto-expanding message textarea, client-side validation with inline status feedback, and direct contact details.
• Accessibility (WCAG 2.1 Level AA): Semantic landmarks (<header>, <nav>, <main>, <section>, <footer>), skip-to-content link (.skip-link), hierarchical headings (<h1>–<h3>), ARIA attributes (aria-live, aria-invalid, aria-required), descriptive alt text, and full keyboard navigation with visible :focus-visible outlines and automatic focus management on form errors.
• Performance & Sustainability: Compressed portfolio images, loading="lazy" on below-the-fold images, a lightweight 100px × 100px repeating paper texture tile with a solid fallback background color, and font-display: swap for custom fonts.

Technologies Used

• HTML5 & CSS3: Semantic markup, custom @font-face typography (Bebas Neue and Nunito), CSS Flexbox layouts with responsive order rearrangements, and media queries (1024px tablet and 600px mobile breakpoints).
• JavaScript (ES6+): DOM manipulation, dynamic textarea height adjustment on input, regex-based email validation, and accessible error state handling (aria-invalid and .focus()).

Setup and Installation Instructions

This project runs entirely in the browser and requires no build tools, Node.js, or external dependencies.
1. Download or clone the project folder:bash
git clone https://github.com
Use code with caution.
1. Navigate to the project folder:bash
cd portfolio-website
Use code with caution.
1. Run locally:
	• Recommended: Open the folder in Visual Studio Code and launch index.html using the Live Server extension (http://127.0.0.1:5500).
	• Alternatively, open index.html directly in any modern web browser.

Usage Guide

• Keyboard Skip Link: Press Tab immediately upon loading the page to reveal the Skip to main content link and press Enter to jump past the navigation bar.
• Section Navigation: Click or press Enter on My Projects, About me, or Contact in the top navigation bar to smoothly scroll to the corresponding section.
• Contact Form: Enter your first name, last name, and email address (plus an optional message) and click Submit. Submitting with missing or invalid fields highlights the first invalid field with aria-invalid="true", moves keyboard focus to it, and displays an inline status message below the button.

Design Decisions & Sustainability Considerations

• Paper Texture Optimization: Rather than loading a large full-screen background image, the tactile paper aesthetic is achieved using a small 100px × 100px repeating tile (ricepaper.png) layered over a matching solid fallback color (#F2EFED) so the page remains legible immediately even on slow connections.
• Typography & Usability Iterations: Following usability testing on early prototypes, individual project titles were updated from vertical rotated text to horizontal <h3> headings to improve reading speed and clarity across all screen sizes.
• Non-Disruptive Form Feedback: Native browser alert pop-ups were replaced with an inline aria-live="polite" status region so keyboard and screen-reader users receive clear feedback without losing their place on the page.

Known Limitations & Future Improvements

• Form Backend Integration: The contact form currently validates inputs and confirms submission on the client side; connecting it to a serverless form endpoint or email API would enable live message delivery.
• Dedicated Project Case Studies: On a single-page layout, project descriptions are kept concise to avoid overwhelming visitors; expanding into a multi-page architecture would allow full process galleries and design iterations for each project.