FROM python:3.11-slim
RUN apt update && apt install -y gcc g++ && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
RUN playwright install chromium
COPY . .
CMD ["celery", "-A", "src.celery_app", "worker", "--loglevel=info"]
