#!/usr/bin/env bash
# exit on error
set -o errexit

echo "Building Backend..."
pip install --upgrade pip
pip install -r requirements.txt

echo "Backend build completed successfully!"
