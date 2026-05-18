#!/bin/bash

echo "Starting Smart Office Assistant Web Application..."
echo ""
cd "$(dirname "$0")/Frontend"
echo "Current directory: $(pwd)"
echo ""
echo "Starting HTTP server on port 8000..."
echo "Open your browser and navigate to: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Try Python 3 first, then Python 2
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    python -m http.server 8000
else
    echo "Error: Python is not installed or not in PATH"
    exit 1
fi
