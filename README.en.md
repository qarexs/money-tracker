# money-tracker

This is an open-source project built with Vue 3, TypeScript, and Vite, designed to provide a simple and user-friendly personal finance management tool. Users can track income and expenses, manage accounts and categories, and visualize financial data through charts.

## Technology Stack

- **Vue 3**: A progressive JavaScript framework for building user interfaces.
- **TypeScript**: Provides strong type checking and an enhanced development experience for the project.
- **Vite**: A fast frontend build tool offering instant hot module replacement and rapid build speeds.
- **Pinia**: For state management.
- **Vue Router**: For handling in-app navigation.
- **Tailwind CSS**: For rapidly building modern, responsive user interfaces.

## Features

- Add and manage financial records (income and expenses).
- Manage accounts and categories.
- Visualize financial data via charts (e.g., pie charts).
- Persist data using local storage (or a simulated local database).

## Installation and Running

1. Clone the repository:

   ```bash
   git clone https://gitee.com/arrexs/money-tracker.git
   ```

2. Navigate to the project directory and install dependencies:

   ```bash
   cd money-tracker
   npm install
   ```

3. Run the project:

   ```bash
   npm run dev
   ```

   This will start the development server and open the application in your browser.

## Directory Structure

- `src/App.vue`: The root component of the application.
- `src/main.ts`: The entry file that creates the Vue application instance.
- `src/components/`: Reusable Vue components.
- `src/views/`: Page-level Vue components.
- `src/stores/`: State management modules implemented with Pinia.
- `src/router/index.ts`: Defines the application routes.
- `src/services/`: Data service layer handling data retrieval and storage.
- `src/models/types.ts`: Defines types used in the application.
- `src/db/index.ts`: Simulated local database or data storage logic.
- `src/assets/`: Static assets such as images.
- `src/style.css`: Global stylesheet.
- `tailwind.config.js`: Tailwind CSS configuration file.

## Contributing

Contributions and suggestions are welcome! Please first review the project's [Contributing Guide](CONTRIBUTING.md) (if available), then submit a Pull Request or report an issue.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.