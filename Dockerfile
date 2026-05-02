# Use the official Node.js image
FROM node:14
# Set the working directory inside the container
WORKDIR /app
# Copy the package.json and install dependencies
COPY package.json /app/
RUN npm install
# Copy the rest of the application code
COPY . /app/
# Expose the port that the app will run on
EXPOSE 8080
# Run the application
CMD ["node", "app.js"]