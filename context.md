# Node.js Website Project - TechSolutions

## Project Overview
A modern corporate website for TechSolutions, a technology services company, built with Node.js and Express.js.

## Project Structure
```
nodejs-website/
├── src/
│   ├── app.js              # Main application file
│   ├── routes/             # Route handlers
│   │   ├── home.js        # Home page routes
│   │   ├── about.js       # About page routes
│   │   ├── services.js    # Services page routes
│   │   ├── clientCatalog.js # Client catalog routes
│   │   ├── contact.js     # Contact form routes
│   │   └── confirmation.js # Form confirmation routes
│   ├── views/             # EJS templates
│   │   ├── partials/      # Reusable components
│   │   │   ├── header.ejs # Site header
│   │   │   └── footer.ejs # Site footer
│   │   ├── home.ejs       # Homepage template
│   │   ├── about.ejs      # About page template
│   │   ├── services.ejs   # Services page template
│   │   ├── clientCatalog.ejs # Client showcase template
│   │   ├── contact.ejs    # Contact form template
│   │   └── confirmation.ejs # Success page template
│   └── public/            # Static files
│       ├── styles.css     # Main stylesheet
│       └── images/        # Image assets
│           ├── logo.png   # Site logo
│           ├── clients/   # Client logos
│           └── team/      # Team member photos
└── package.json           # Project dependencies
```

## Technologies Used
- **Backend:**
  - Node.js
  - Express.js
  - EJS templating
  - Body-parser for form handling

- **Frontend:**
  - HTML5
  - CSS3 with modern features
  - Font Awesome icons
  - Responsive design
  - Custom animations

## Features
- Modern responsive design
- Animated components
- Contact form with validation
- Client showcase
- Team member profiles
- Service catalog
- Social media integration

## Pages
1. **Home (/):**
   - Hero section
   - Featured services
   - Company overview

2. **About (/about):**
   - Company history
   - Mission and vision
   - Team members
   - Achievement statistics

3. **Services (/services):**
   - Service cards
   - Technical capabilities
   - Call-to-action sections

4. **Client Catalog (/clientCatalog):**
   - Client showcase
   - Project portfolio
   - Testimonials
   - Success statistics

5. **Contact (/contact):**
   - Contact form
   - Company information
   - Social media links
   - Location details

6. **Confirmation (/confirmation):**
   - Success message
   - Next steps
   - Return to home option

## Running the Project
```bash
# Install dependencies
npm install

# Start the server
node src/app.js

# Access the website
http://localhost:3000
```

## Future Enhancements
- Database integration
- Email functionality
- Admin dashboard
- Blog section
- Project portfolio
- Multilanguage support