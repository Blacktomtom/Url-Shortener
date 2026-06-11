# URL Shortener

### Overview

This project is a straightforward URL shortener that lets you transform long, unwieldy links into clean, shareable short ones. It's designed to solve the common problem of managing and sharing lengthy URLs by providing a quick and easy way to generate compact links that you can also track.

### Description

Ever find yourself with a link that's just too long to share elegantly? This URL Shortener is your go-to solution. It's a clean, intuitive web application that allows users to shorten any URL, then track its performance and manage all their created links from a personalized dashboard. Say goodbye to messy links and hello to better organization and insights!

### Installation

To get this project up and running on your local machine, follow these steps:

*   **Clone the Repository**:
    ```bash
    git clone https://github.com/yourusername/urlshortener-task.git
    cd urlshortener-task
    ```

*   **Install Dependencies**:
    ```bash
    npm install
    ```

*   **Start the Development Server**:
    ```bash
    npm run dev
    ```

    This will start the application, usually accessible at `http://localhost:5173`.

### Usage

Once you have the application running, here's how you can use it:

1.  **Landing Page**: When you first open the application, you'll land on a welcoming page that explains what the URL Shortener does.
2.  **Authentication**: Click on "Sign in" or "Get started" to navigate to the authentication page. Here, you can either sign up for a new account or sign in with existing credentials.
3.  **Dashboard Access**: After successfully signing in, you'll be redirected to your personal dashboard. This is where all the magic happens.
4.  **Shorten a URL**: In the "Shorten your URL" section, paste your long link into the input field and click the "Shorten URL" button. Your new, shortened link will appear in the list below.
5.  **Manage Links**:
    *   **View**: All your shortened links are displayed in a table showing the original URL, the shortened version, and the creation date. You can click on the original URL to view its statistics page.
    *   **Edit**: To change the original URL of a shortened link, click the "Edit" icon (pencil) next to it. The input field will change to "Edit your URL", allowing you to update the link.
    *   **Delete**: If you want to remove a link, click the "Trash" icon. You'll get a confirmation prompt before it's permanently deleted.
6.  **View Link Statistics**: Click on any original URL in your dashboard to go to a dedicated statistics page for that link. Here, you'll see total clicks, a timeline of click activity, referrer sources, and browser usage data.
7.  **Logout**: When you're done, click the "Logout" button in the navigation bar to securely exit your session.

### Features

*   **URL Shortening**: Quickly convert lengthy URLs into compact, easy-to-share links.
*   **User Authentication**: Secure sign-up and sign-in functionality to manage your personal links.
*   **Personalized Dashboard**: A dedicated interface to view, manage, edit, and delete all your created short links.
*   **Link Editing**: Update the original URL associated with any existing shortened link.
*   **Link Deletion**: Remove unwanted short links from your dashboard with a simple click.
*   **Detailed Link Statistics**: Access analytics for each link, including total clicks, activity timeline, referrer information, and browser breakdown.

### Technologies Used

| Technology         | Description                           |
| :----------------- | :------------------------------------ |
| **React**          | Frontend library for building UIs     |
| **JavaScript**     | Programming language                  |
| **Vite**           | Fast build tool for modern web projects |
| **React Router DOM** | Declarative routing for React apps      |
| **Axios**          | Promise-based HTTP client             |
| **Sonner**         | Accessible toast notifications        |
| **Lucide React**   | Beautiful and customizable SVG icons  |
| **ESLint**         | Pluggable JavaScript linter           |

### Contributing

We welcome contributions to this project! If you'd like to help improve it, please follow these steps:

1.  **Fork the Repository**: Start by forking the project to your GitHub account.
2.  **Create a New Branch**: Create a new branch for your feature or bug fix:
    ```bash
    git checkout -b feature/your-feature-name
    ```
3.  **Make Your Changes**: Implement your changes, ensuring your code adheres to the existing style and conventions.
4.  **Commit Your Changes**: Commit your changes with a clear and concise message:
    ```bash
    git commit -m "feat: Add new feature"
    ```
    or
    ```bash
    git commit -m "fix: Resolve bug in module X"
    ```
5.  **Push to Your Fork**: Push your branch to your forked repository:
    ```bash
    git push origin feature/your-feature-name
    ```
6.  **Open a Pull Request**: Go to the original repository on GitHub and open a pull request. Provide a detailed description of your changes.

### License

This project is licensed under the MIT License.

### Author Info

*   **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourusername)
*   **X (Twitter)**: [@yourhandle](https://x.com/yourhandle)

---

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)