#!/bin/bash
set -e # IMPORTANT: This stops the script if any command fails, preventing fake successes

echo "=== INITIALIZING ==="

# 1. Build the Portfolio
echo "1. Building Portfolio..."
cd portfolio
CI=false npm run build
cd ..

# 2. Build the Frontend (React App)
echo "2. Building Frontend..."
cd frontend
CI=false npm run build
cd ..

# 3. Copy Portfolio into Frontend
echo "3. Copying portfolio to frontend..."
mkdir -p frontend/build/portfolio
cp -r portfolio/build/. frontend/build/portfolio/

echo "=== BUILD COMPLETE ==="
echo "Listing files in frontend/build/portfolio:"
ls -la frontend/build/portfolio