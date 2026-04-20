from fastapi import FastAPI, Request, Form, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from simple_chatbot import SolrChatBot
from new_mcp_server import search_solr
import asyncio
from typing import Optional

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="template")

# Initialize bot
bot = SolrChatBot()

@app.on_event("startup")
async def startup_event():
    await bot.connect_and_run()

@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/search")
async def search(request: Request):
    query = None
    try:
        body = await request.json()
        query = body.get("query")
    except Exception:
        form_data = await request.form()
        query = form_data.get("query")

    if not query:
        return {"response": "Please provide a query."}

    response = await bot.chat_with_user(query)
    return {"response": response}

@app.post("/api/search")
async def api_search(payload: dict = Body(...)):
    query = payload.get("query")
    if not query:
        return {"status": "error", "message": "Please provide a query."}

    results = search_solr(query=query)
    return results

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)