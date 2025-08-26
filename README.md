# Node.js Website Project

This is a basic Node.js website project that includes essential pages such as Home, About, Services, Client Catalog, and Contact Us. The project is built using Express.js and EJS for templating.

## Project Structure

```
nodejs-website
├── src
│   ├── app.js
│   ├── routes
│   │   ├── home.js
│   │   ├── about.js
│   │   ├── services.js
│   │   ├── clientCatalog.js
│   │   ├── contact.js
│   │   └── confirmation.js
│   ├── views
│   │   ├── home.ejs
│   │   ├── about.ejs
│   │   ├── services.ejs
│   │   ├── clientCatalog.ejs
│   │   ├── contact.ejs
│   │   └── confirmation.ejs
│   └── public
│       └── styles.css
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd nodejs-website
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the server, run the following command:
```
node src/app.js
```

The application will be available at `http://localhost:3000`.

## Features

- Home Page: Overview of the website.
- About Page: Information about the website or organization.
- Services Page: Details of the services offered.
- Client Catalog: A list of clients or projects.
- Contact Us: A form for users to submit inquiries.
- Confirmation Page: A page displayed after successful form submission.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.