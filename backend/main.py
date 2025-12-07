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
    
class TaskOut( Task ):
    priority : str


@app.post("/add_task")
def add_task(task: Task):
    # category = predict_category(task.text)
    priority = predict_priority(task.text)
    
    full_task = TaskOut(
        text = task.text,
        due_date = task.due_date,
        priority = priority
    )
    
    tasks.append(full_task)

    return full_task
    
@app.get("/tasks", response_model = List[TaskOut])
def get_tasks():
    return tasks