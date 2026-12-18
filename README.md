# CareerTrack -- Job Application Management System

CareerTrack is a full-stack job application management system built
using the **MERN stack**. It helps users organise their job search by
creating an account and managing job applications in one place. Users
can add, view, update, and delete application records and monitor their
application progress through a dashboard.

**GitHub repository:** https://github.com/VaralaxmiDusa/CareerTrack\
**Local frontend:** http://localhost:5173/

------------------------------------------------------------------------

## 1. Features and Functionality

-   User registration and login.
-   Password hashing for secure password storage.
-   JWT-based authentication and protected API routes.
-   User-specific job application management.
-   Add, view, edit, and delete job applications.
-   Dashboard with an overview of application activity and progress.
-   MongoDB database persistence.
-   Frontend and backend communication through REST API endpoints.

## 2. Technologies Used

  Area                Technology
  ------------------- --------------------------------------------------
  Frontend            React.js
  Backend             Node.js, Express.js
  Database            MongoDB
  ODM                 Mongoose
  Authentication      JSON Web Token (JWT)
  Password hashing    bcrypt
  API communication   HTTP / JSON
  Development tools   Visual Studio Code, Code0 extension, Git, GitHub

## 3. Application Architecture

CareerTrack follows a client-server architecture using the MERN stack.

``` text
             React Frontend
       (Login, Register, Dashboard,
         Application Forms, UI)
                    |
             HTTP / JSON API
                    |
                    v
          Node.js + Express Backend
       (Routes, Middleware, Controllers)
                    |
                 Mongoose
                    |
                    v
                 MongoDB
          (Users and Applications)
```

**Request flow:** 1. Users interact with the React frontend. 2. The
frontend sends HTTP requests to the Express backend. 3. Authentication
middleware verifies JWT tokens for protected routes. 4. Controllers
process requests and use Mongoose models to interact with MongoDB. 5.
The backend returns JSON responses, and the frontend updates the
interface.

## 4. API Endpoints

  -------------------------------------------------------------------------------
  Method            Endpoint                  Description       Access
  ----------------- ------------------------- ----------------- -----------------
  `GET`             `/api/health`             Check backend API Public
                                              status            

  `POST`            `/api/auth/register`      Register a new    Public
                                              user              

  `POST`            `/api/auth/login`         Log in and        Public
                                              receive an        
                                              authentication    
                                              token             

  `GET`             `/api/auth/me`            Get the           Protected
                                              authenticated     
                                              user's details    

  `GET`             `/api/applications`       Retrieve the      Protected
                                              logged-in user's  
                                              applications      

  `POST`            `/api/applications`       Create a job      Protected
                                              application       

  `GET`             `/api/applications/:id`   Retrieve a        Protected
                                              specific          
                                              application       

  `PUT`             `/api/applications/:id`   Update an         Protected
                                              application       

  `DELETE`          `/api/applications/:id`   Delete an         Protected
                                              application       
  -------------------------------------------------------------------------------

Protected endpoints require a valid authentication token.

## 5. Setup and Installation

### Prerequisites

-   [Node.js](https://nodejs.org/)
-   [MongoDB Community
    Server](https://www.mongodb.com/try/download/community)
-   npm (included with Node.js)
-   Git (optional, for cloning the repository)

### Clone the repository

``` bash
git clone https://github.com/VaralaxmiDusa/CareerTrack.git
cd CareerTrack
```

### Install backend dependencies

``` bash
cd server
npm install
```

### Install frontend dependencies

``` bash
cd ../client
npm install
```

### Configure environment variables

Create a `.env` file inside the `server` directory:

``` env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Make sure MongoDB is running before starting the application. Replace
the example JWT secret with a strong private value. Do not upload `.env`
files or secrets to GitHub.

## 6. Running the Application

From the project root directory (the folder containing `client`,
`server`, and `start.bat`), run this single command in PowerShell:

``` powershell
.\start.bat
```

The launcher starts the backend and frontend development servers in
separate terminal windows and opens the application in the browser. Keep
both terminal windows open while using the application.

Default local addresses:

-   Frontend: http://localhost:5173/
-   Backend: http://localhost:5000/

## 7. Screenshots and Demonstration

The following screenshots show the main CareerTrack workflows. The image
files are stored in the project root folder (the same folder as this
`README.md`).

### Home Page

![CareerTrack Home Page](Screenshots/Home.png)

### Add Application

![Add Job Application]("C:\Users\varal\Downloads\CareerTrack-Complete\CareerTrack\Screenshots\Add Application.png")

### Edit Application

![Edit Job Application](Screenshots/Edit%20Application.png)

### Delete Application

![Delete Job Application](Screenshots/Delete.png)

### Dashboard Update

![CareerTrack Dashboard](Screenshots/Dashboard.png)

**Demonstration link:** A public hosted demo has not been provided. The
application can currently be run locally using the instructions above.
Add a hosted demo URL here if one becomes available.

## 8. AI Development Experience -- Code0

The Code0 VS Code extension was installed and explored during
CareerTrack development as an AI-assisted development tool. Its use was
limited. Code0 was not responsible for implementing the main application
features, and no substantial Code0-generated code changes are claimed.

The following development activities describe the areas explored or
identified for AI-assisted review:

1.  **Project code review:** Exploring how an AI coding assistant could
    help inspect the existing React frontend and Express backend
    structure.
2.  **Authentication review:** Identifying registration, login, password
    hashing, JWT handling, and protected routes as areas for security
    and implementation review.
3.  **Frontend-backend integration review:** Identifying API paths, HTTP
    methods, request data, and authentication headers as areas to
    inspect when troubleshooting integration.
4.  **Validation and error-handling review:** Identifying frontend form
    validation and backend request validation as possible improvement
    areas.
5.  **Testing and debugging support:** Identifying registration, login,
    and job-application CRUD workflows as important test cases.

**Transparency note:** These are exploratory review areas, not five
completed Code0 implementations. Only add specific prompts, responses,
generated changes, or fixes to this section after actually performing
and independently verifying them.

## 9. Testing and Verification

The following core workflows were manually checked during development:

-   User registration and login.
-   Adding a job application.
-   Refreshing the application and confirming saved data remains
    available.
-   Editing an existing application.
-   Deleting an application.

Further testing can include invalid form inputs, unauthenticated API
requests, invalid application IDs, database connection failures, and
checks that users cannot access another user's application data.

## 10. Known Limitations

-   The project is documented for local development; a public deployment
    URL has not been provided.
-   Additional automated tests and broader negative-case testing can be
    added.
-   Code0 usage was limited and did not include substantial
    implementation changes.

## 11. Future Enhancements

-   Add automated frontend and backend tests.
-   Improve filtering and searching of job applications.
-   Add reminders for interviews and follow-up dates.
-   Improve form validation and user-facing error messages.
-   Deploy the application with a hosted database and production
    environment configuration.

------------------------------------------------------------------------

## Author

**Varalaxmi Dusa**\
B.Tech -- Computer Science and Data Science\
Mahatma Gandhi Institute of Technology

**Repository:** https://github.com/VaralaxmiDusa/CareerTrack
