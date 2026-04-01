# assignment_api

A Rails 7 API backend for transaction data.

## Requirements

* Ruby 3.4.4
* PostgreSQL
* Bundler

## Setup

1. Install gems:
   ```bash
   bundle install
   ```

2. Create and migrate the database:
   ```bash
   bundle exec rails db:create db:migrate
   ```

3. (Optional) Seed or load fixture data if needed.

## Running locally

Start the Rails server:

```bash
bundle exec rails server
```

The API is available at `http://localhost:3000`.

## API endpoints

### GET /api/v1/transactions

Returns a list of transactions.

Optional query parameter:

* `category` — filter transactions by category

Example:

```bash
curl http://localhost:3000/api/v1/transactions
curl http://localhost:3000/api/v1/transactions?category=Food
```

If no transactions match the requested category, the API returns a `404` response.

## Testing

Run the test suite with:

```bash
bundle exec rails test
```

## Docker

Build the image:

```bash
docker build -t assignment_api .
```

Run the container (ensure PostgreSQL is accessible and configured):

```bash
docker run --rm -p 3000:3000 assignment_api
```

## Configuration

Database connection details are managed in `config/database.yml`.

For production, use environment variables such as:

* `DATABASE_URL`
* `ASSIGNMENT_API_DATABASE_PASSWORD`
