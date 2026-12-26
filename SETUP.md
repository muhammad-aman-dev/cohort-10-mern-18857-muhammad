# Notes App setup
Needs Node 22.22+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # edit .env
    npm run dev

    cd client && npm install && npm run dev            # second terminal

Tests: `npm test` in each folder. SonarQube: run `sonar-scanner` from the root after the tests.
