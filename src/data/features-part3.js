// AiAtlas Features - Part 3: Agents, Multi-Agent Systems, Scaling

export const featuresPart3 = [
  // === SINGLE AGENT SYSTEMS ===
  {
    id: "agent-001",
    title: "Agent Architecture Basics",
    category: "single-agent",
    difficulty: "medium",
    tags: ["agentic", "llm"],
    shortDescription: "Understanding the core components of an AI agent",
    problem: "Building autonomous AI systems that can reason, plan, and take actions to accomplish tasks.",
    implementation: `## Agent Architecture

### Core Components
\`\`\`
┌─────────────────────────────────────┐
│           AI Agent                   │
├─────────────────────────────────────┤
│  [Brain/LLM]                        │
│     ↓                               │
│  [Memory] ← Short-term / Long-term  │
│     ↓                               │
│  [Planning] → Task Decomposition    │
│     ↓                               │
│  [Tools] → External APIs/Functions  │
│     ↓                               │
│  [Action] → Execute & Observe       │
└─────────────────────────────────────┘
\`\`\`

### Basic Agent Implementation
\`\`\`python
class SimpleAgent:
    def __init__(self, llm, tools):
        self.llm = llm
        self.tools = {t.name: t for t in tools}
        self.memory = []
    
    def run(self, task):
        self.memory.append({"role": "user", "content": task})
        
        while True:
            # Think
            response = self.llm.chat(self.memory)
            
            # Check for tool use
            if tool_call := self.extract_tool_call(response):
                result = self.tools[tool_call.name].run(tool_call.args)
                self.memory.append({
                    "role": "tool", 
                    "content": result
                })
            else:
                # Final answer
                return response
    
    def extract_tool_call(self, response):
        # Parse tool calls from LLM response
        ...
\`\`\`

### Agent Loop Pattern
1. Receive task
2. Think/Reason
3. Decide action
4. Execute tool
5. Observe result
6. Repeat or respond`,
    azureServices: ["Azure OpenAI", "Azure Functions"],
    estimatedTime: "3 hours",
    prerequisites: ["pr-005"]
  },
  {
    id: "agent-002",
    title: "Tool/Function Calling",
    category: "single-agent",
    difficulty: "medium",
    tags: ["agentic", "llm", "azure"],
    shortDescription: "Enabling agents to use external tools and APIs",
    problem: "Agents need to interact with external systems, APIs, and databases to accomplish real-world tasks.",
    implementation: `## Function Calling with Azure OpenAI

### Define Tools
\`\`\`python
tools = [
    {
        "type": "function",
        "function": {
            "name": "search_database",
            "description": "Search the product database",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "Search query"
                    },
                    "category": {
                        "type": "string",
                        "enum": ["electronics", "clothing", "food"]
                    }
                },
                "required": ["query"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "send_email",
            "description": "Send an email to a customer",
            "parameters": {
                "type": "object",
                "properties": {
                    "to": {"type": "string"},
                    "subject": {"type": "string"},
                    "body": {"type": "string"}
                },
                "required": ["to", "subject", "body"]
            }
        }
    }
]
\`\`\`

### Call with Tools
\`\`\`python
response = client.chat.completions.create(
    model="gpt-4",
    messages=messages,
    tools=tools,
    tool_choice="auto"
)

if response.choices[0].message.tool_calls:
    for tool_call in response.choices[0].message.tool_calls:
        func_name = tool_call.function.name
        func_args = json.loads(tool_call.function.arguments)
        
        # Execute the function
        result = execute_function(func_name, func_args)
        
        # Add result to messages
        messages.append({
            "role": "tool",
            "tool_call_id": tool_call.id,
            "content": str(result)
        })
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure Functions"],
    estimatedTime: "2 hours",
    prerequisites: ["agent-001"]
  },
  {
    id: "agent-003",
    title: "Agent Memory Systems",
    category: "single-agent",
    difficulty: "hard",
    tags: ["agentic", "llm", "vector-db"],
    shortDescription: "Implementing short-term and long-term memory for agents",
    problem: "Agents need to remember context, learn from interactions, and recall relevant information.",
    implementation: `## Agent Memory Architecture

### Memory Types
1. **Short-term**: Current conversation context
2. **Long-term**: Persistent knowledge storage
3. **Episodic**: Past interaction memories
4. **Semantic**: Facts and knowledge

### Implementation
\`\`\`python
class AgentMemory:
    def __init__(self, vector_store):
        self.short_term = []  # Current session
        self.vector_store = vector_store  # Long-term
        self.max_short_term = 20
    
    def add_to_short_term(self, message):
        self.short_term.append(message)
        if len(self.short_term) > self.max_short_term:
            # Summarize and store old messages
            summary = self.summarize(self.short_term[:10])
            self.store_long_term(summary)
            self.short_term = self.short_term[10:]
    
    def store_long_term(self, content, metadata=None):
        embedding = get_embedding(content)
        self.vector_store.add(
            content=content,
            embedding=embedding,
            metadata=metadata or {}
        )
    
    def recall(self, query, k=5):
        # Search long-term memory
        relevant = self.vector_store.search(query, k=k)
        return relevant
    
    def get_context(self, query):
        # Combine short-term and relevant long-term
        long_term = self.recall(query)
        return {
            "recent": self.short_term[-10:],
            "relevant": long_term
        }
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure AI Search", "Azure Cosmos DB"],
    estimatedTime: "4 hours",
    prerequisites: ["agent-001", "rag-002"]
  },

  // === MULTI-AGENT SYSTEMS ===
  {
    id: "ma-001",
    title: "Multi-Agent Architecture Patterns",
    category: "multi-agent",
    difficulty: "hard",
    tags: ["agentic", "multi-agent"],
    shortDescription: "Architectural patterns for multi-agent systems",
    problem: "Complex tasks require multiple specialized agents working together. Need to design coordination patterns.",
    implementation: `## Multi-Agent Patterns

### 1. Hierarchical (Manager-Worker)
\`\`\`
        ┌─────────────┐
        │   Manager   │ ← Task delegation
        │    Agent    │
        └──────┬──────┘
     ┌─────────┼─────────┐
     ↓         ↓         ↓
┌─────────┐┌─────────┐┌─────────┐
│ Worker 1││ Worker 2││ Worker 3│
│(Research)│(Writing)│(Review) │
└─────────┘└─────────┘└─────────┘
\`\`\`

### 2. Peer-to-Peer (Collaborative)
\`\`\`
Agent A ←──→ Agent B
   ↑           ↑
   └─────┬─────┘
         ↓
      Agent C
\`\`\`

### 3. Pipeline (Sequential)
\`\`\`
Input → Agent1 → Agent2 → Agent3 → Output
        (Parse)  (Process) (Format)
\`\`\`

### 4. Debate (Adversarial)
\`\`\`
Question → [Agent Pro] → Argument
        → [Agent Con] → Counter
        → [Judge Agent] → Decision
\`\`\`

### When to Use Each
| Pattern | Use Case |
|---------|----------|
| Hierarchical | Complex workflows, delegation |
| Peer-to-Peer | Brainstorming, creative tasks |
| Pipeline | Data processing, transformations |
| Debate | Decision making, analysis |`,
    azureServices: ["Azure OpenAI", "Azure Service Bus"],
    estimatedTime: "4 hours",
    prerequisites: ["agent-001", "agent-002"]
  },
  {
    id: "ma-002",
    title: "2-Agent Collaboration System",
    category: "multi-agent",
    difficulty: "hard",
    tags: ["agentic", "multi-agent"],
    shortDescription: "Building a simple two-agent collaborative system",
    problem: "Starting with multi-agent systems. Two agents that can delegate and collaborate on tasks.",
    implementation: `## Two-Agent System

### Use Case: Writer + Reviewer
\`\`\`python
class WriterAgent:
    system_prompt = """You are an expert technical writer.
    Write clear, accurate content based on the given topic.
    Format output in markdown."""
    
    def write(self, topic):
        return self.llm.chat([
            {"role": "system", "content": self.system_prompt},
            {"role": "user", "content": f"Write about: {topic}"}
        ])

class ReviewerAgent:
    system_prompt = """You are a critical reviewer.
    Review the content for:
    - Accuracy
    - Clarity
    - Completeness
    Provide specific feedback."""
    
    def review(self, content):
        return self.llm.chat([
            {"role": "system", "content": self.system_prompt},
            {"role": "user", "content": f"Review this:\\n{content}"}
        ])

class TwoAgentPipeline:
    def __init__(self):
        self.writer = WriterAgent()
        self.reviewer = ReviewerAgent()
    
    def run(self, topic, max_iterations=3):
        content = self.writer.write(topic)
        
        for i in range(max_iterations):
            feedback = self.reviewer.review(content)
            
            if "APPROVED" in feedback:
                return content
            
            # Revise based on feedback
            content = self.writer.write(
                f"Original: {content}\\n\\nFeedback: {feedback}\\n\\nRevise:"
            )
        
        return content
\`\`\``,
    azureServices: ["Azure OpenAI"],
    estimatedTime: "3 hours",
    prerequisites: ["ma-001"]
  },
  {
    id: "ma-003",
    title: "4-Agent Task Force",
    category: "multi-agent",
    difficulty: "advanced",
    tags: ["agentic", "multi-agent", "production"],
    shortDescription: "Building a 4-agent system for complex task handling",
    problem: "Complex projects need specialized agents: Planner, Researcher, Executor, and Reviewer.",
    implementation: `## Four-Agent Task Force

### Agent Roles
1. **Planner**: Breaks down tasks, creates plan
2. **Researcher**: Gathers information
3. **Executor**: Implements/writes
4. **Reviewer**: Quality assurance

### Implementation
\`\`\`python
class AgentTaskForce:
    def __init__(self, llm):
        self.planner = Agent(llm, PLANNER_PROMPT)
        self.researcher = Agent(llm, RESEARCHER_PROMPT, tools=[search])
        self.executor = Agent(llm, EXECUTOR_PROMPT, tools=[code_exec])
        self.reviewer = Agent(llm, REVIEWER_PROMPT)
        self.state = {}
    
    async def run(self, task):
        # 1. Planning Phase
        plan = await self.planner.think(task)
        self.state["plan"] = plan
        
        # 2. Research Phase (parallel)
        research_tasks = plan.get_research_items()
        research_results = await asyncio.gather(*[
            self.researcher.research(item)
            for item in research_tasks
        ])
        self.state["research"] = research_results
        
        # 3. Execution Phase
        for step in plan.steps:
            result = await self.executor.execute(
                step, 
                context=self.state
            )
            self.state[f"step_{step.id}"] = result
        
        # 4. Review Phase
        review = await self.reviewer.review(self.state)
        
        if review.needs_revision:
            return await self.revise(review.feedback)
        
        return self.state["final_output"]
\`\`\`

### Communication Protocol
\`\`\`python
class AgentMessage:
    sender: str
    recipient: str
    type: Literal["request", "response", "feedback"]
    content: dict
    timestamp: datetime
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure Service Bus", "Azure Functions"],
    estimatedTime: "6 hours",
    prerequisites: ["ma-002"]
  },
  {
    id: "ma-004",
    title: "Agent Orchestration Framework",
    category: "multi-agent",
    difficulty: "advanced",
    tags: ["agentic", "multi-agent", "production"],
    shortDescription: "Building a reusable framework for orchestrating multiple agents",
    problem: "Need a flexible framework to coordinate any number of agents with different capabilities.",
    implementation: `## Agent Orchestration Framework

### Orchestrator Design
\`\`\`python
class AgentOrchestrator:
    def __init__(self):
        self.agents = {}
        self.workflows = {}
        self.message_bus = MessageBus()
    
    def register_agent(self, agent_id, agent, capabilities):
        self.agents[agent_id] = {
            "agent": agent,
            "capabilities": capabilities,
            "status": "idle"
        }
    
    def define_workflow(self, name, steps):
        """
        steps = [
            {"agent": "planner", "action": "plan"},
            {"agent": "researcher", "action": "research", "parallel": True},
            {"agent": "executor", "action": "execute"},
        ]
        """
        self.workflows[name] = steps
    
    async def run_workflow(self, workflow_name, input_data):
        steps = self.workflows[workflow_name]
        context = {"input": input_data}
        
        for step in steps:
            agent = self.agents[step["agent"]]["agent"]
            
            if step.get("parallel"):
                # Run in parallel
                tasks = context.get("tasks", [input_data])
                results = await asyncio.gather(*[
                    agent.run(task, context) for task in tasks
                ])
                context[step["agent"]] = results
            else:
                result = await agent.run(input_data, context)
                context[step["agent"]] = result
            
            # Broadcast result
            await self.message_bus.publish(
                f"{step['agent']}.complete",
                context[step["agent"]]
            )
        
        return context

# Usage
orchestrator = AgentOrchestrator()
orchestrator.register_agent("planner", PlannerAgent(), ["planning"])
orchestrator.register_agent("researcher", ResearchAgent(), ["search"])
orchestrator.register_agent("writer", WriterAgent(), ["writing"])

orchestrator.define_workflow("content_creation", [
    {"agent": "planner", "action": "plan"},
    {"agent": "researcher", "action": "research"},
    {"agent": "writer", "action": "write"}
])

result = await orchestrator.run_workflow("content_creation", "Write about AI")
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure Service Bus", "Azure Event Grid"],
    estimatedTime: "8 hours",
    prerequisites: ["ma-003"]
  },

  // === SCALING ===
  {
    id: "scale-001",
    title: "Load Balancing for LLM APIs",
    category: "scaling",
    difficulty: "hard",
    tags: ["scaling", "production", "azure"],
    shortDescription: "Distributing load across multiple LLM deployments",
    problem: "Single deployment has rate limits. Need to scale across multiple deployments/regions.",
    implementation: `## LLM Load Balancing

### Architecture
\`\`\`
                    ┌─────────────────┐
                    │  Load Balancer  │
                    └────────┬────────┘
         ┌──────────────────┼──────────────────┐
         ↓                  ↓                  ↓
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ Azure OpenAI    │ │ Azure OpenAI    │ │ Azure OpenAI    │
│ East US         │ │ West Europe     │ │ Southeast Asia  │
└─────────────────┘ └─────────────────┘ └─────────────────┘
\`\`\`

### Implementation
\`\`\`python
class LLMLoadBalancer:
    def __init__(self, deployments):
        self.deployments = deployments
        self.current_index = 0
        self.health_status = {d["name"]: True for d in deployments}
    
    def get_next_deployment(self):
        # Round-robin with health check
        for _ in range(len(self.deployments)):
            deployment = self.deployments[self.current_index]
            self.current_index = (self.current_index + 1) % len(self.deployments)
            
            if self.health_status[deployment["name"]]:
                return deployment
        
        raise Exception("No healthy deployments")
    
    async def call(self, messages, **kwargs):
        deployment = self.get_next_deployment()
        
        try:
            client = AzureOpenAI(
                azure_endpoint=deployment["endpoint"],
                api_key=deployment["key"]
            )
            return await client.chat.completions.create(
                model=deployment["model"],
                messages=messages,
                **kwargs
            )
        except RateLimitError:
            self.health_status[deployment["name"]] = False
            # Retry with next deployment
            return await self.call(messages, **kwargs)
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure Load Balancer", "Azure Traffic Manager"],
    estimatedTime: "4 hours",
    prerequisites: ["gs-002"]
  },
  {
    id: "scale-002",
    title: "Scaling to Millions of Users",
    category: "scaling",
    difficulty: "advanced",
    tags: ["scaling", "production", "azure"],
    shortDescription: "Architecture for handling millions of concurrent users",
    problem: "Building AI systems that can handle millions of users with low latency and high availability.",
    implementation: `## Enterprise Scale Architecture

### Reference Architecture
\`\`\`
Users (Millions)
      ↓
[Azure Front Door] ← Global Load Balancing, WAF
      ↓
[Azure API Management] ← Rate Limiting, Auth
      ↓
[Azure Kubernetes Service]
├── [API Pods] (Auto-scaling)
├── [Worker Pods] (Async processing)
└── [Cache Layer] (Redis)
      ↓
[Azure OpenAI] ← Multi-region, PTU
├── East US (PTU: 100)
├── West Europe (PTU: 100)
└── Southeast Asia (PTU: 50)
      ↓
[Azure Cosmos DB] ← Global distribution
\`\`\`

### Key Components

**1. Provisioned Throughput Units (PTU)**
\`\`\`
PTU = guaranteed capacity
Pay-per-token = burst capacity
Hybrid = PTU base + overflow to pay-per-token
\`\`\`

**2. Async Processing**
\`\`\`python
# Use queues for non-real-time requests
async def handle_request(request):
    if request.priority == "low":
        await queue.send(request)
        return {"status": "queued", "id": request.id}
    else:
        return await process_immediately(request)
\`\`\`

**3. Caching Strategy**
\`\`\`python
# Cache common queries
cache_key = hash(messages + model + temperature)
if cached := await redis.get(cache_key):
    return cached

response = await llm.generate(messages)
await redis.set(cache_key, response, ttl=3600)
return response
\`\`\`

### Capacity Planning
| Users | Requests/sec | PTU Needed | Cost/month |
|-------|--------------|------------|------------|
| 10K | 50 | 10 | $3K |
| 100K | 500 | 100 | $30K |
| 1M | 5000 | 1000 | $300K |`,
    azureServices: ["Azure OpenAI", "Azure Front Door", "AKS", "Cosmos DB", "Redis"],
    estimatedTime: "8 hours",
    prerequisites: ["scale-001"]
  }
];

