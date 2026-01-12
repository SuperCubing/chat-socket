# syntax=docker/dockerfile:1.4
FROM python:3.14.0

WORKDIR /app

COPY requirements.txt /app
RUN --mount=type=cache,target=/root/.cache/pip \
    pip3 install -r requirements.txt

COPY . /app

EXPOSE 5000

ENTRYPOINT ["flask"]
CMD ["--app", "main", "run", "--host=0.0.0.0", "--port=5000"]