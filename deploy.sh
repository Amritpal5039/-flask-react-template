#!/bin/bash

echo "Starting deployment..."

set -e

APP_DIR="/var/www/flask-react-template"

echo "Going to project directory..."
cd $APP_DIR

echo "Pulling latest code..."
git pull origin main

echo "Building React frontend..."
cd frontend
npm ci
npm run build

echo "Copying build to nginx folder..."
sudo rm -rf /var/www/html/*
sudo cp -r build/* /var/www/html/

echo "Setting up Python backend..."
cd ../backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt

echo "Restarting backend..."

pkill gunicorn || true

gunicorn --bind unix:/tmp/app.sock app:app --daemon

echo "Reloading nginx..."
sudo nginx -s reload

echo "Deployment finished successfully!"

