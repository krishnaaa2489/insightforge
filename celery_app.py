from celery import Celery # celery is used for task  queing and execution 
from dotenv import load_dotenv # to load environment variables from .env file

load_dotenv() # access the environment variables that helps in configuring the celery application 

app = Celery(
    "worker", # name of appli 
    broker="redis://localhost:6379/0", 
    backend="redis://localhost:6379/0", # stores tasks 
    include=["tasks"] #list of modules containing tasks ,
)
