from fastapi import APIRouter, Request
from sse_starlette.sse import EventSourceResponse
from app.services.agent_service import agent_service

router = APIRouter()

@router.post("/solve")
async def solve_stream(request: Request):
    """
    Agentic Solve Endpoint (SSE).
    Orchestrates RAG Cache -> Small LLM -> Big LLM flow.
    """
    try:
        data = await request.json()
    except:
        data = {}
    
    query = data.get("text", "") or "integration problem"
    
    return EventSourceResponse(agent_service.process_stream(query))

@router.post("/analyze")
async def analyze_stream(request: Request):
    """Alias for solve"""
    return await solve_stream(request)
