from fastapi import FastAPI
from pydantic import BaseModel
# from ai.classifier import predict_category, predict_priority
from model import predict_priority
from data import tasks
from typing import List


app = FastAPI()

class Task( BaseModel ):
    text: str
    due_date: str | None = None
    description : str
    
class TaskOut( Task ):
    priority : str


@app.post("/add_task")
def add_task(task: Task):
    # category = predict_category(task.text)
    priority = predict_priority(task.text)
    
    full_task = TaskOut(
        text = task.text,
        due_date = task.due_date,
        priority = priority,
        description = task.description,
    )
    
    tasks.append(full_task)

    return full_task
    
@app.get("/tasks", response_model = List[TaskOut])
def get_tasks():
    return tasks

@app.post("/clear_tasks")
def clear_tasks():
    # global tasks
    # tasks = []
    tasks.clear()
    return("message Tasks cleared")



# test
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)