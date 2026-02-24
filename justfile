set shell := ["bash", "-c"]

# default recipe to display help information
@list:
  just --list

# remove files created by tooling and packaging
clean:
  rm -rf node_modules
  rm -rf .next
  rm -f tsconfig.tsbuildinfo
  rm -f pnpm-lock.yaml

# Install the dependencies
install *ARGS:
  pnpm install {{ ARGS }}

# wipe dependencies, then install them again
reinstall: clean install

# Update the dependencies
update *ARGS:
  pnpm update {{ ARGS }}

# run formatter on all files
format:
  pre-commit run prettier --all-files

# Run all linters and fix issues
lint:
  pre-commit run --all-files

# Start the development server
start:
  pnpm exec next dev --turbopack

# Build the application
build:
  pnpm exec next build

db-generate:
  drizzle-kit generate

db-migrate:
  drizzle-kit migrate

db-push:
  drizzle-kit push

db-studio:
  drizzle-kit studio
