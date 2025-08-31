#!/bin/bash
# This script is intended to be run from the root of the project.
# It will cd into the backend directory and install dependencies.
cd backend
npm install express mongoose bcryptjs jsonwebtoken cors dotenv
npm install -D nodemon
