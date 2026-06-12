#!/bin/sh

set -e

echo "Waiting for database..."
while ! nc -z db 5432; do
  sleep 0.1
done

echo "Database ready"

echo "Running migrations..."
python manage.py migrate --noinput

echo "Seeding data..."
python manage.py seed_divisions
python manage.py seed_teams


echo "Starting server..."
exec "$@"