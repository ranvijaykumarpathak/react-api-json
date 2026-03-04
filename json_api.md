# react-api-json
# How to fetch data from an API and work with JSON Server.
# Install Json Server
npm install -g json-server
# Create a db.json file at project root 
  
{
  "students": [
    { "id": 1, "name": "Raghav", "course": "React" }
  ]
}
# Start Json Server 
json-server --watch db.json --port 5000

# API End Point 
API endpoint: http://localhost:5000/students


