# ollama-playground
Place to store code from our olama experiments

## Build the container
```
docker build -t ollama-playground .
```

## Run the container
```
docker run -it --name ollama-playground  --publish 3001:3000 --publish 2301:2300 --volume .:/usr/src/app ollama-playground
```

## Install an agent in your docker

Choose your agent to connect with ollama
```
docker exec -it ollama-playground npm install -g opencode-ai
```

```
docker exec -it ollama-playground npm --force install -g --ignore-scripts @earendil-works/pi-coding-agent
```

```
docker exec -it ollama-playground source ../claud-install.sh
```
You will need to login to your account in a web browser when setting up claude

## Attach to the running container

```
docker exec -w /usr/src/app -it ollama-playground bash
```

## Run opencode
\model allows you to change models
Ollama (local) is your machine

```
docker exec -w /usr/src/app -it ollama-playground opencode
```

## Run PI
\model allows you to change models
Ollama (local) is your machine

```
docker exec -w /usr/src/app -it ollama-playground pi
```

## Run Claude

```
 docker exec -w /usr/src/app -it ollama-playground /root/.local/bin/claude
```