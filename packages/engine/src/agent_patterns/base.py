import abc
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field

class AgentState(BaseModel):
    """The thread-safe, immutable-ish state passed between agents."""
    data: Dict[str, Any] = Field(default_factory=dict)
    history: List[Dict[str, Any]] = Field(default_factory=list)

class PatternResult(BaseModel):
    """Standardized output for all patterns."""
    final_output: str
    metadata: Dict[str, Any] = Field(default_factory=dict)
    confidence: float = 1.0

class BasePattern(abc.ABC):
    """Abstract base class for all agent patterns."""
    
    def __init__(self, name: str, description: str):
        self.name = name
        self.description = description
    
    @abc.abstractmethod
    async def execute(self, input_data: str, **kwargs) -> PatternResult:
        """The core execution logic for the pattern."""
        pass

    def log_step(self, step_name: str, details: Dict[str, Any]):
        """Standardized tracing (OpenTelemetry-ready)."""
        print(f"[TRACING] [{self.name}] Step: {step_name} | {details}")
