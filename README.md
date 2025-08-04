# GameBoards

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Code Quality & Formatting

This project uses ESLint and Prettier for code quality and formatting.

### Available Scripts

- `npm run lint` - Run ESLint to check for code issues
- `npm run lint:fix` - Run ESLint and automatically fix issues where possible
- `npm run format` - Format all code files with Prettier
- `npm run format:check` - Check if all files are properly formatted
- `npm run check-all` - Run both linting and format checking
- `npm run pre-commit` - Run pre-commit checks (linting + formatting)

### Pre-commit Setup

To set up automatic pre-commit checks, you can:

1. **Use the provided script**: Run `npm run pre-commit` before committing
2. **Set up Git hooks**: Install pre-commit framework and use the `.pre-commit-config.yaml` file
3. **Manual integration**: Add the pre-commit script to your Git hooks

### Configuration Files

- `.eslintrc.js` - ESLint configuration with Angular-specific rules
- `.prettierrc` - Prettier formatting rules
- `.pre-commit-config.yaml` - Pre-commit framework configuration
- `scripts/pre-commit.sh` - Manual pre-commit script

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
