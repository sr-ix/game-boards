#!/bin/bash

# Pre-commit script for linting and formatting
echo "🔍 Running pre-commit checks..."

# Run ESLint
echo "📝 Running ESLint..."
npm run lint
if [ $? -ne 0 ]; then
    echo "❌ ESLint found issues. Please fix them before committing."
    exit 1
fi

# Run Prettier check
echo "🎨 Checking code formatting..."
npm run format:check
if [ $? -ne 0 ]; then
    echo "❌ Code formatting issues found. Run 'npm run format' to fix them."
    exit 1
fi

echo "✅ All pre-commit checks passed!"
exit 0 