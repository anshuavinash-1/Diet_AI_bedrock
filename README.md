# Diet AI with Amazon Bedrock

An AI-powered Indian diet planner built using Amazon Bedrock, Claude models, Node.js, Express, and React.

## Features

- Generate vegetarian / vegan Indian diet plans
- AI-powered meal suggestions
- Protein-based recommendations
- Uses Amazon Bedrock Converse API
- React frontend + Express backend

## Tech Stack

- React
- Node.js
- Express
- Amazon Bedrock
- AWS SDK v3

## Setup

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## API Endpoint

POST `/generate-diet`

Example Request:

```json
{
  "protein": 50,
  "dietType": "vegetarian",
  "restrictions": "soy"
}
```

## Future Improvements

- User authentication
- Save diet history
- Better protein accuracy
- ECS deployment
- Mobile responsive UI


## Webapp Screenshot
AWS_Bedrock 
<img width="1269" height="771" alt="AWS_bedrock" src="https://github.com/user-attachments/assets/9df8ef0c-c66d-4214-81a5-454dc96d65c0" />


