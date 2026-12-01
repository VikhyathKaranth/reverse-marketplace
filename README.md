# Reverse Marketplace / SkillSwap

A reverse marketplace where users offer products, skills, or services and find people whose needs match them.

## Services

- React + TypeScript frontend: `frontend/`
- Spring Boot core API: `backend/springboot-service/` on port 8080
- Express matching API: `backend/node-service/` on port 3001

## Run

```bash
npm install
npm run dev
npm run backend:node
npm run backend:spring
```

The Spring service requires Java 17+ and downloads Maven through the Maven Wrapper. Express and React dependencies are installed separately.
