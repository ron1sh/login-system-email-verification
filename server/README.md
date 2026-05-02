# Backend Setup

## Install dependencies
npm install

## Environment variabless
Create `.env`

DATABASE_URL=...
EMAIL_API=...
REDIS_URL=...

## Setup database
npx prisma generate
npx prisma migrate dev --name init

## Start Redis
redis-server

## Run server
npm run dev

//// run both npm run dev and npm run worker separately before that run redis server. 
## Run worker
npm run worker