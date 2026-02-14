FROM denoland/deno:latest

COPY . .

CMD [ "deno", "run", "-A", "main.ts" ]