FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

EXPOSE 5000

CMD ["bun", "dev", "index.ts"]

# create the image using docker terminal  for this project
# docker build -t phase-1-backend .
# docker run -p 80:5000 phase-1-backend 
# curl http://localhost/deploy