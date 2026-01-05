// AiAtlas Features - Part 1: Getting Started, Prompting, Model Selection

export const featuresPart1 = [
  // === GETTING STARTED ===
  {
    id: "gs-001",
    title: "Understanding LLMs",
    category: "getting-started",
    difficulty: "easy",
    tags: ["genai", "llm"],
    shortDescription: "Introduction to Large Language Models and how they work",
    problem: "New to AI? Need to understand the basics of how LLMs generate text and process information.",
    implementation: `## What are LLMs?

Large Language Models (LLMs) are neural networks trained on massive text datasets to understand and generate human-like text.

### Key Concepts

1. **Tokens**: LLMs break text into tokens (words or subwords)
2. **Context Window**: Maximum tokens the model can process at once
3. **Temperature**: Controls randomness in outputs (0-1)
4. **Top-P**: Nucleus sampling for diverse responses

### How They Work

\`\`\`
User Input -> Tokenization -> Model Processing -> Token Generation -> Response
\`\`\`

### Popular LLMs
- GPT-4, GPT-3.5 (OpenAI)
- Claude (Anthropic)
- Llama (Meta)
- Gemini (Google)

### Getting Started Steps
1. Choose a provider (Azure OpenAI, OpenAI, etc.)
2. Get API credentials
3. Make your first API call
4. Experiment with different parameters`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "1-2 hours",
    prerequisites: []
  },
  {
    id: "gs-002",
    title: "Setting Up Azure OpenAI",
    category: "getting-started",
    difficulty: "easy",
    tags: ["genai", "azure", "llm"],
    shortDescription: "Complete guide to setting up Azure OpenAI Service",
    problem: "Need to configure Azure OpenAI for your GenAI project with proper authentication and deployment.",
    implementation: `## Azure OpenAI Setup Guide

### Step 1: Create Azure OpenAI Resource
\`\`\`bash
az cognitiveservices account create \\
  --name myOpenAI \\
  --resource-group myResourceGroup \\
  --kind OpenAI \\
  --sku S0 \\
  --location eastus
\`\`\`

### Step 2: Deploy a Model
1. Go to Azure OpenAI Studio
2. Select Deployments
3. Create new deployment
4. Choose model (gpt-4, gpt-35-turbo)
5. Set deployment name

### Step 3: Get Credentials
\`\`\`python
import os
from openai import AzureOpenAI

client = AzureOpenAI(
    azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT"),
    api_key=os.getenv("AZURE_OPENAI_KEY"),
    api_version="2024-02-15-preview"
)
\`\`\`

### Step 4: Test Connection
\`\`\`python
response = client.chat.completions.create(
    model="gpt-4",  # deployment name
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
\`\`\``,
    azureServices: ["Azure OpenAI Service", "Azure Portal"],
    estimatedTime: "30 minutes",
    prerequisites: ["Azure subscription"]
  },
  {
    id: "gs-003",
    title: "API Authentication Patterns",
    category: "getting-started",
    difficulty: "easy",
    tags: ["genai", "azure"],
    shortDescription: "Secure authentication methods for AI APIs",
    problem: "Implementing secure, production-ready authentication for Azure OpenAI and other AI services.",
    implementation: `## Authentication Patterns

### 1. API Key Authentication (Simple)
\`\`\`python
# Not recommended for production
headers = {"api-key": os.getenv("AZURE_OPENAI_KEY")}
\`\`\`

### 2. Azure AD Authentication (Recommended)
\`\`\`python
from azure.identity import DefaultAzureCredential
from openai import AzureOpenAI

credential = DefaultAzureCredential()
token = credential.get_token("https://cognitiveservices.azure.com/.default")

client = AzureOpenAI(
    azure_endpoint=endpoint,
    azure_ad_token=token.token,
    api_version="2024-02-15-preview"
)
\`\`\`

### 3. Managed Identity (Production)
\`\`\`python
from azure.identity import ManagedIdentityCredential

# Works in Azure VMs, App Service, Functions
credential = ManagedIdentityCredential()
\`\`\`

### Best Practices
- Never hardcode credentials
- Use Azure Key Vault for secrets
- Rotate keys regularly
- Use RBAC for access control`,
    azureServices: ["Azure AD", "Azure Key Vault", "Managed Identity"],
    estimatedTime: "1 hour",
    prerequisites: ["gs-002"]
  },

  // === PROMPTING ===
  {
    id: "pr-001",
    title: "Basic Prompt Structure",
    category: "prompting",
    difficulty: "easy",
    tags: ["genai", "llm"],
    shortDescription: "Fundamental prompt structure for effective LLM interactions",
    problem: "Writing prompts that consistently produce the desired output from LLMs.",
    implementation: `## Prompt Structure Framework

### The CRISPE Framework
- **C**apacity: Define the AI's role
- **R**equest: What you want
- **I**nstructions: How to do it
- **S**tandards: Quality criteria
- **P**erspective: Viewpoint to adopt
- **E**xamples: Sample outputs

### Basic Template
\`\`\`
You are a [ROLE] with expertise in [DOMAIN].

Task: [SPECIFIC REQUEST]

Requirements:
- [REQUIREMENT 1]
- [REQUIREMENT 2]

Format: [OUTPUT FORMAT]

Example:
[EXAMPLE INPUT] -> [EXAMPLE OUTPUT]
\`\`\`

### Example Prompt
\`\`\`
You are a senior Python developer with expertise in FastAPI.

Task: Review this code for security vulnerabilities.

Requirements:
- Check for SQL injection
- Identify authentication issues
- Flag any hardcoded secrets

Format: Bullet points with severity (High/Medium/Low)
\`\`\``,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "30 minutes",
    prerequisites: ["gs-001"]
  },
  {
    id: "pr-002",
    title: "System Prompts Design",
    category: "prompting",
    difficulty: "easy",
    tags: ["genai", "llm"],
    shortDescription: "Crafting effective system prompts for consistent behavior",
    problem: "Creating system prompts that establish consistent AI personality and behavior across conversations.",
    implementation: `## System Prompt Design

### Purpose of System Prompts
- Define AI personality and tone
- Set behavioral boundaries
- Establish domain expertise
- Configure output preferences

### Structure
\`\`\`python
system_prompt = """
You are [NAME], an AI assistant for [COMPANY/PURPOSE].

## Core Behaviors
- Always be helpful and professional
- Admit when you don't know something
- Ask clarifying questions when needed

## Expertise Areas
- [DOMAIN 1]
- [DOMAIN 2]

## Response Guidelines
- Keep responses concise unless asked for detail
- Use bullet points for lists
- Include code examples when relevant

## Restrictions
- Do not provide medical/legal advice
- Do not generate harmful content
- Redirect off-topic questions politely
"""
\`\`\`

### Best Practices
1. Be specific about role and expertise
2. Define clear boundaries
3. Include example behaviors
4. Test with edge cases`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "1 hour",
    prerequisites: ["pr-001"]
  },
  {
    id: "pr-003",
    title: "Few-Shot Prompting",
    category: "prompting",
    difficulty: "medium",
    tags: ["genai", "llm"],
    shortDescription: "Using examples to guide LLM outputs",
    problem: "Getting consistent, formatted outputs by providing examples in the prompt.",
    implementation: `## Few-Shot Prompting

### What is Few-Shot?
Providing examples in your prompt to guide the model's output format and style.

### Example: Sentiment Analysis
\`\`\`python
prompt = """
Analyze the sentiment of customer reviews.

Examples:
Review: "This product is amazing! Best purchase ever!"
Sentiment: Positive
Confidence: 95%

Review: "Terrible quality, broke after one day."
Sentiment: Negative
Confidence: 90%

Review: "It's okay, nothing special but works fine."
Sentiment: Neutral
Confidence: 75%

Now analyze:
Review: "{user_review}"
Sentiment:
"""
\`\`\`

### Tips for Few-Shot
1. Use 3-5 examples for best results
2. Cover edge cases in examples
3. Keep examples diverse
4. Match example format to desired output

### When to Use
- Classification tasks
- Structured data extraction
- Format-specific outputs
- Domain-specific terminology`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "45 minutes",
    prerequisites: ["pr-001", "pr-002"]
  },
  {
    id: "pr-004",
    title: "Chain-of-Thought Prompting",
    category: "prompting",
    difficulty: "medium",
    tags: ["genai", "llm", "agentic"],
    shortDescription: "Breaking down complex reasoning into steps",
    problem: "Improving LLM performance on complex reasoning tasks by encouraging step-by-step thinking.",
    implementation: `## Chain-of-Thought (CoT) Prompting

### Basic CoT
\`\`\`
Solve this step by step:
[PROBLEM]

Think through each step before giving the final answer.
\`\`\`

### Zero-Shot CoT
Simply add: "Let's think step by step"

### Few-Shot CoT Example
\`\`\`python
prompt = """
Q: A store has 45 apples. They sell 18 and receive 27 more. How many do they have?

Let's solve step by step:
1. Start with 45 apples
2. Sell 18: 45 - 18 = 27 apples
3. Receive 27: 27 + 27 = 54 apples
Answer: 54 apples

Q: A restaurant has 120 seats. 65 are occupied, then 20 leave and 35 arrive. How many empty seats?

Let's solve step by step:
"""
\`\`\`

### When to Use CoT
- Math problems
- Logic puzzles
- Multi-step reasoning
- Code debugging
- Complex analysis`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "1 hour",
    prerequisites: ["pr-003"]
  },
  {
    id: "pr-005",
    title: "ReAct Prompting Pattern",
    category: "prompting",
    difficulty: "hard",
    tags: ["genai", "agentic", "llm"],
    shortDescription: "Combining reasoning and action in prompts",
    problem: "Enabling LLMs to reason about tasks and take actions iteratively for complex problem-solving.",
    implementation: `## ReAct (Reasoning + Acting) Pattern

### The Pattern
\`\`\`
Thought: [What I need to do/figure out]
Action: [Tool/API to use]
Observation: [Result of action]
... (repeat) ...
Final Answer: [Conclusion]
\`\`\`

### Example Implementation
\`\`\`python
REACT_PROMPT = """
You have access to these tools:
- search(query): Search the web
- calculate(expression): Do math
- lookup(term): Check knowledge base

Use this format:
Thought: I need to...
Action: tool_name(input)
Observation: [tool output will appear here]
... repeat until solved ...
Thought: I now have the answer
Final Answer: [your answer]

Question: {question}

Thought:"""

def react_loop(question):
    prompt = REACT_PROMPT.format(question=question)
    while True:
        response = llm(prompt)
        if "Final Answer:" in response:
            return extract_answer(response)
        action = extract_action(response)
        observation = execute_tool(action)
        prompt += f"\\n{response}\\nObservation: {observation}\\nThought:"
\`\`\`

### Benefits
- Transparent reasoning
- Tool integration
- Self-correction
- Audit trail`,
    azureServices: ["Azure OpenAI Service", "Azure Functions"],
    estimatedTime: "2 hours",
    prerequisites: ["pr-004"]
  },

  // === MODEL SELECTION ===
  {
    id: "ms-001",
    title: "Model Comparison Framework",
    category: "model-selection",
    difficulty: "medium",
    tags: ["genai", "llm", "azure"],
    shortDescription: "Systematic approach to comparing and selecting LLMs",
    problem: "Choosing the right model for your use case among many options (GPT-4, GPT-3.5, Claude, etc.).",
    implementation: `## Model Selection Framework

### Evaluation Criteria

| Criteria | GPT-4 | GPT-3.5 | GPT-4o |
|----------|-------|---------|--------|
| Reasoning | 5/5 | 3/5 | 5/5 |
| Speed | 3/5 | 5/5 | 4/5 |
| Cost | 1/5 | 5/5 | 3/5 |
| Context | 128K | 16K | 128K |

### Decision Matrix
\`\`\`python
def select_model(requirements):
    if requirements.needs_vision:
        return "gpt-4o"
    if requirements.budget_constrained:
        return "gpt-35-turbo"
    if requirements.complex_reasoning:
        return "gpt-4"
    if requirements.speed_critical:
        return "gpt-35-turbo"
    return "gpt-4o"  # balanced default
\`\`\`

### Cost Analysis (per 1M tokens)
- GPT-4: $30 input / $60 output
- GPT-3.5: $0.50 input / $1.50 output
- GPT-4o: $5 input / $15 output

### Use Case Recommendations
| Use Case | Recommended Model |
|----------|------------------|
| Customer Support | GPT-3.5 Turbo |
| Code Generation | GPT-4 |
| Document Analysis | GPT-4o |
| Simple Q&A | GPT-3.5 Turbo |`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "2 hours",
    prerequisites: ["gs-001"]
  },
  {
    id: "ms-002",
    title: "Benchmark Testing Setup",
    category: "model-selection",
    difficulty: "medium",
    tags: ["genai", "llm"],
    shortDescription: "Creating benchmarks to evaluate model performance",
    problem: "Objectively measuring and comparing model performance for your specific use case.",
    implementation: `## Benchmark Testing Framework

### Test Dataset Structure
\`\`\`python
test_cases = [
    {
        "id": "TC001",
        "category": "reasoning",
        "input": "...",
        "expected_output": "...",
        "evaluation_criteria": ["accuracy", "format"]
    }
]
\`\`\`

### Evaluation Metrics
\`\`\`python
class ModelEvaluator:
    def evaluate(self, model, test_cases):
        results = {
            "accuracy": 0,
            "latency_avg": 0,
            "cost_total": 0,
            "format_compliance": 0
        }
        
        for case in test_cases:
            start = time.time()
            response = model.generate(case["input"])
            latency = time.time() - start
            
            results["accuracy"] += self.check_accuracy(
                response, case["expected_output"]
            )
            results["latency_avg"] += latency
            
        return self.normalize_results(results)
\`\`\`

### Automated Scoring
\`\`\`python
def llm_as_judge(response, expected, criteria):
    judge_prompt = f"""
    Rate this response on {criteria} (1-10):
    Expected: {expected}
    Actual: {response}
    Score:"""
    return int(llm(judge_prompt))
\`\`\``,
    azureServices: ["Azure OpenAI Service", "Azure ML"],
    estimatedTime: "3 hours",
    prerequisites: ["ms-001"]
  },
  {
    id: "ms-003",
    title: "Dynamic Model Routing",
    category: "model-selection",
    difficulty: "hard",
    tags: ["genai", "agentic", "llm", "production"],
    shortDescription: "Automatically routing queries to optimal models",
    problem: "Implementing intelligent routing that selects the best model based on query complexity and requirements.",
    implementation: `## Dynamic Model Router

### Architecture
\`\`\`
Query -> Classifier -> Router -> Model Pool -> Response
                         |
                    Cost/Latency
                    Optimizer
\`\`\`

### Implementation
\`\`\`python
class ModelRouter:
    def __init__(self):
        self.models = {
            "gpt-4": {"cost": 0.03, "latency": 2.0, "quality": 5},
            "gpt-35-turbo": {"cost": 0.002, "latency": 0.5, "quality": 3},
            "gpt-4o": {"cost": 0.005, "latency": 1.0, "quality": 4}
        }
    
    def classify_query(self, query):
        # Use lightweight model for classification
        complexity = self.analyze_complexity(query)
        return {
            "complexity": complexity,
            "needs_reasoning": self.needs_reasoning(query),
            "token_estimate": len(query.split()) * 1.3
        }
    
    def route(self, query, constraints=None):
        analysis = self.classify_query(query)
        
        if analysis["complexity"] > 0.8:
            return "gpt-4"
        elif constraints and constraints.get("max_cost"):
            return self.optimize_for_cost(analysis)
        else:
            return "gpt-4o"  # balanced
    
    def analyze_complexity(self, query):
        indicators = [
            len(query) > 500,
            "analyze" in query.lower(),
            "compare" in query.lower(),
            query.count("?") > 2
        ]
        return sum(indicators) / len(indicators)
\`\`\``,
    azureServices: ["Azure OpenAI Service", "Azure Functions"],
    estimatedTime: "4 hours",
    prerequisites: ["ms-001", "ms-002"]
  }
];

