set shell := ["bash", "-c"]

# default recipe to display help information
@list:
  just --list

# remove files created by tooling and packaging
clean:
  rm -rf node_modules
  rm -rf .next
  rm -f tsconfig.tsbuildinfo

# Install the npm dependencies
install:
  pnpm install

# run formatter on all files
format:
  pnpm exec prettier --write "**/*.{ts,tsx,js,jsx,mdx}" --cache

# Run all linters and fix issues
lint: format
  pnpm exec next lint --fix
  pnpm exec tsc --noEmit

# TODO: db migrations
# "db:generate": "drizzle-kit generate",
# "db:migrate": "drizzle-kit migrate",
# "db:push": "drizzle-kit push",
# "db:studio": "drizzle-kit studio",

# Start the development server
start:
  pnpm exec next dev --turbo

# Build the application
build: clean
  pnpm exec next build
