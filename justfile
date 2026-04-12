set shell := ["bash", "-c"]

# Define a variable for the db docker container name
DB_CONTAINER_NAME := "first-strokes-postgres"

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
start: db-start db-migrate build
  pnpm exec tsx scripts/seed-dev-user.ts
  rm -rf .next
  pnpm exec next dev --turbopack

# Build the application
build:
  pnpm run optimize-images
  pnpm exec next build

# starts a local postgres instance via docker
db-start:
  ./start-database.sh

db-stop:
  docker stop {{DB_CONTAINER_NAME}}

# deletes the local postgres instance
db-wipe:
  docker rm -f {{DB_CONTAINER_NAME}}

# generates the database schema
db-generate:
  pnpm exec drizzle-kit generate

# applies the database schema
db-migrate:
  pnpm exec drizzle-kit migrate

# pushes the database schema to the local postgres instance
db-push:
  pnpm exec drizzle-kit push

db-studio:
  pnpm exec drizzle-kit studio
