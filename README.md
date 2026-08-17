# CS 465 Full Stack Development Portfolio

## Travlr Getaways Full Stack Web Application

This repository contains my completed full stack web application developed throughout CS 465: Full Stack Development. The Travlr Getaways project demonstrates the development of a web application using the MEAN stack: MongoDB, Express, Angular, and Node.js. The application includes a customer-facing website, a single-page administrative application, RESTful API functionality, database integration, and secure administrator authentication.

Throughout the project, I progressed from developing the basic customer-facing application to connecting persistent database storage, creating RESTful API endpoints, developing an Angular single-page application, and implementing authentication and authorization. The project provided experience with both frontend and backend development while demonstrating how the different layers of a full stack application work together.

## Architecture

### Frontend Development

The Travlr Getaways application uses different approaches to frontend development for the customer-facing and administrative portions of the application.

The customer-facing website uses Express with HTML templates and JavaScript. Express handles requests on the server and renders the appropriate views before sending them to the browser. This approach works well for pages where much of the content can be generated on the server and delivered as a complete page.

The administrative portion of the application uses Angular to create a single-page application (SPA). Unlike the traditional server-rendered approach, the SPA loads the application in the browser and dynamically updates the interface as administrators interact with it. Angular components separate different areas of the interface and allow functionality to be reused throughout the application.

JavaScript and TypeScript provide the application logic supporting these interfaces. JavaScript is used extensively on the server through Node.js and Express, while TypeScript provides additional structure for the Angular application.

Working with both approaches demonstrated that frontend architecture should be selected according to the application's requirements. The customer-facing Express application provides a relatively straightforward way to serve content, while the Angular SPA provides a more interactive experience for administrators who need to manage travel information without repeatedly loading entirely new pages.

### MongoDB and the Backend

The backend uses MongoDB, a NoSQL database, to provide persistent storage for application data. MongoDB was appropriate for the project because its document-based structure works naturally with JavaScript and JSON-like data.

Instead of organizing information into traditional relational tables, MongoDB stores documents containing fields representing the application's data. Mongoose provides schemas and models that allow the Node.js application to interact with MongoDB in a structured way.

This architecture works particularly well with the MEAN stack because information can move between MongoDB, Express, Angular, and Node.js without requiring extensive transformation between different data formats.

## Functionality

### JavaScript and JSON

Although their names are similar, JavaScript and JSON serve different purposes. JavaScript is a programming language that contains variables, functions, conditional logic, objects, and other functionality used to control application behavior. JSON, or JavaScript Object Notation, is a lightweight data-interchange format used to represent and transfer structured information.

JSON plays an important role in connecting the frontend and backend portions of the Travlr application. The Angular administrative application sends HTTP requests to REST API endpoints provided by the Express and Node.js backend. Data can then be exchanged between these layers in JSON format.

For example, when trip information is retrieved from the database, the backend can return that information through the API as JSON. Angular can interpret that data and display it through reusable UI components. When an administrator adds or modifies a trip, the application can send the updated information back to the API for processing and storage in MongoDB.

### Refactoring and Reusable Components

Refactoring was an important part of developing the application. As the project became more complex, code was reorganized so responsibilities were separated between routes, controllers, models, services, and UI components.

One significant example was transitioning travel data away from static JSON data and connecting it to MongoDB through the REST API. This improved the application because travel information could be stored persistently and accessed through standardized API requests rather than being dependent on a static file.

The Angular administrative interface also benefited from reusable components. Components such as the trip list, trip card, add-trip interface, and edit-trip interface separated specific responsibilities within the UI. Services were used to centralize communication with the backend API rather than duplicating HTTP logic throughout individual components.

Reusable UI components improve efficiency because the same functionality and presentation can be used in multiple places. They also improve maintainability and consistency. When functionality needs to be updated, developers can modify the appropriate component or service instead of locating and changing duplicated code throughout an application.

## Testing

### Methods, Endpoints, and Security

Testing a full stack application requires understanding how HTTP methods interact with API endpoints. An endpoint represents a specific location within the API where the client can request or modify resources. HTTP methods describe the operation being performed on those resources.

The primary methods used in RESTful development include GET for retrieving information, POST for creating information, PUT for updating existing information, and DELETE for removing information. Testing these operations requires verifying not only that the endpoint responds but also that it returns the appropriate status code and data and makes the expected changes to the database.

Throughout development, API functionality can be tested independently from the frontend. This is valuable because it allows developers to determine whether an issue originates in the user interface, API, application logic, or database.

Adding authentication creates another layer of complexity. Protected operations should not simply be tested to determine whether they work for an authenticated administrator. They should also be tested to confirm that unauthorized requests are rejected appropriately.

In the final iteration of Travlr Getaways, authentication functionality was added for the administrative interface. This required implementing user authentication, authentication middleware, and protected API functionality. Testing therefore had to consider different application states, including valid credentials, invalid credentials, authenticated requests, and requests without the required authorization.

Security makes automated and manual testing more complicated because tests may need to obtain and provide valid authentication credentials before accessing protected endpoints. However, these additional tests are important because a secure application must verify both that authorized users can access functionality and that unauthorized users cannot.

## Reflection

CS 465 expanded my understanding of software development by allowing me to work through the complete development of a full stack application rather than concentrating on only one layer of a system. Before this course, I had experience working with individual programming concepts and applications, but this project helped me better understand how frontend interfaces, backend logic, APIs, databases, and security must operate together.

One of the most valuable skills I developed was troubleshooting across multiple layers of an application. A problem visible in the browser may originate in an Angular component, an HTTP request, an Express route, a controller, a database model, or the database itself. Learning how to isolate these problems and systematically determine their source strengthened my debugging and problem-solving abilities.

I also gained practical experience with MongoDB, Express, Angular, Node.js, RESTful APIs, JSON, TypeScript, JavaScript, authentication, reusable UI components, and version control with Git and GitHub. Working with Git branches throughout development also provided experience managing different iterations of a larger software project.

This course has helped me become a more marketable technology professional because I can demonstrate more than familiarity with individual programming languages. I now have a completed project that demonstrates my ability to understand and work across an application's architecture, connect frontend and backend systems, implement persistent data storage, develop RESTful services, incorporate authentication and security, troubleshoot technical problems, and manage source code using Git and GitHub.

The completed Travlr Getaways application provides a portfolio artifact that demonstrates both my technical development skills and my ability to take a software project through multiple stages of the development lifecycle.
