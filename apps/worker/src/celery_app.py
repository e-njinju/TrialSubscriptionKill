import os, redis
from celery import Celery
broker = redis.from_url(os.getenv("REDIS_URL"))
app = Celery("tsk", broker=broker, backend=broker)
app.conf.update(task_serializer="json", accept_content=["json"], result_serializer="json", timezone="UTC")
