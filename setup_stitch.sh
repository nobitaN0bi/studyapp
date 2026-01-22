#!/bin/bash

# Stitch MCP Setup Helper for Linux

# 1. Install Google Cloud SDK if not present
if ! command -v gcloud &> /dev/null; then
    echo "Installing Google Cloud SDK..."
    curl https://sdk.cloud.google.com | bash -s -- --disable-prompts
    export PATH=$PATH:$HOME/google-cloud-sdk/bin
    echo 'export PATH=$PATH:$HOME/google-cloud-sdk/bin' >> ~/.bashrc
else
    echo "Google Cloud SDK is already installed."
fi

echo "---------------------------------------------------"
echo "ACTION REQUIRED: Please run the following commands:"
echo "1. gcloud auth login"
echo "2. gcloud auth application-default login"
echo "---------------------------------------------------"
echo "After logging in, please provide your Google Cloud Project ID."
