// AiAtlas Features - Part 2: RAG, Vector Databases, Embeddings

export const featuresPart2 = [
  // === RAG FUNDAMENTALS ===
  {
    id: "rag-001",
    title: "RAG Architecture Overview",
    category: "rag",
    difficulty: "medium",
    tags: ["genai", "rag", "llm"],
    shortDescription: "Understanding Retrieval Augmented Generation architecture",
    problem: "LLMs have knowledge cutoffs and can hallucinate. RAG provides real-time, accurate information retrieval.",
    implementation: `## RAG Architecture

### What is RAG?
Retrieval Augmented Generation combines:
1. **Retrieval**: Find relevant documents
2. **Augmentation**: Add context to prompt
3. **Generation**: LLM generates response

### Architecture Flow
\`\`\`
User Query
    ↓
[Query Embedding]
    ↓
[Vector Search] ← Vector Database
    ↓
[Retrieved Docs]
    ↓
[Prompt + Context]
    ↓
[LLM Generation]
    ↓
Response
\`\`\`

### Basic Implementation
\`\`\`python
class BasicRAG:
    def __init__(self, vector_store, llm):
        self.vector_store = vector_store
        self.llm = llm
    
    def query(self, user_query, top_k=5):
        # 1. Retrieve relevant documents
        docs = self.vector_store.similarity_search(
            user_query, k=top_k
        )
        
        # 2. Build context
        context = "\\n".join([d.content for d in docs])
        
        # 3. Generate response
        prompt = f"""
        Context: {context}
        
        Question: {user_query}
        
        Answer based on the context above:
        """
        
        return self.llm.generate(prompt)
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure AI Search"],
    estimatedTime: "2 hours",
    prerequisites: ["gs-002"]
  },
  {
    id: "rag-002",
    title: "Vector Database Selection",
    category: "rag",
    difficulty: "medium",
    tags: ["genai", "rag", "vector-db", "azure"],
    shortDescription: "Choosing the right vector database for your RAG system",
    problem: "Multiple vector DB options exist. Need to select based on scale, features, and Azure integration.",
    implementation: `## Vector Database Comparison

### Azure AI Search (Recommended for Azure)
\`\`\`python
from azure.search.documents import SearchClient
from azure.search.documents.indexes import SearchIndexClient

# Create index with vector field
index = SearchIndex(
    name="documents",
    fields=[
        SimpleField(name="id", type=SearchFieldDataType.String, key=True),
        SearchableField(name="content", type=SearchFieldDataType.String),
        SearchField(
            name="embedding",
            type=SearchFieldDataType.Collection(SearchFieldDataType.Single),
            vector_search_dimensions=1536,
            vector_search_profile_name="myProfile"
        )
    ]
)
\`\`\`

### Comparison Table
| Feature | Azure AI Search | Pinecone | Weaviate | Chroma |
|---------|-----------------|----------|----------|--------|
| Managed | Yes | Yes | Optional | No |
| Scale | Enterprise | Enterprise | Medium | Small |
| Hybrid Search | Yes | No | Yes | No |
| Azure Integration | Native | API | API | Local |
| Cost | $$$ | $$ | $ | Free |

### Selection Criteria
- **Azure AI Search**: Enterprise, hybrid search, Azure-native
- **Pinecone**: Serverless, simple, fast setup
- **Weaviate**: Open source, multimodal
- **Chroma**: Local development, prototyping`,
    azureServices: ["Azure AI Search", "Azure Cosmos DB"],
    estimatedTime: "3 hours",
    prerequisites: ["rag-001"]
  },
  {
    id: "rag-003",
    title: "Text Embedding Models",
    category: "rag",
    difficulty: "medium",
    tags: ["genai", "rag", "embedding", "azure"],
    shortDescription: "Understanding and using embedding models for RAG",
    problem: "Converting text to vectors for semantic search requires choosing and implementing the right embedding model.",
    implementation: `## Embedding Models Guide

### Azure OpenAI Embeddings
\`\`\`python
from openai import AzureOpenAI

client = AzureOpenAI(...)

def get_embedding(text, model="text-embedding-ada-002"):
    response = client.embeddings.create(
        input=text,
        model=model
    )
    return response.data[0].embedding

# Usage
embedding = get_embedding("Hello world")  # Returns 1536-dim vector
\`\`\`

### Model Comparison
| Model | Dimensions | Performance | Cost |
|-------|------------|-------------|------|
| text-embedding-ada-002 | 1536 | Good | $ |
| text-embedding-3-small | 1536 | Better | $ |
| text-embedding-3-large | 3072 | Best | $$ |

### Batch Processing
\`\`\`python
def batch_embed(texts, batch_size=100):
    embeddings = []
    for i in range(0, len(texts), batch_size):
        batch = texts[i:i+batch_size]
        response = client.embeddings.create(
            input=batch,
            model="text-embedding-3-small"
        )
        embeddings.extend([e.embedding for e in response.data])
    return embeddings
\`\`\`

### Best Practices
- Normalize embeddings for cosine similarity
- Use batch processing for large datasets
- Cache embeddings to reduce costs
- Consider dimensionality reduction for storage`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "2 hours",
    prerequisites: ["rag-001"]
  },
  {
    id: "rag-004",
    title: "Document Chunking Strategies",
    category: "rag",
    difficulty: "medium",
    tags: ["genai", "rag"],
    shortDescription: "Effective strategies for splitting documents into chunks",
    problem: "Documents must be split into optimal chunks for embedding and retrieval without losing context.",
    implementation: `## Chunking Strategies

### 1. Fixed-Size Chunking
\`\`\`python
def fixed_chunk(text, chunk_size=500, overlap=50):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - overlap
    return chunks
\`\`\`

### 2. Semantic Chunking
\`\`\`python
def semantic_chunk(text):
    # Split by paragraphs/sections
    paragraphs = text.split("\\n\\n")
    
    chunks = []
    current_chunk = ""
    
    for para in paragraphs:
        if len(current_chunk) + len(para) < 1000:
            current_chunk += para + "\\n\\n"
        else:
            chunks.append(current_chunk.strip())
            current_chunk = para + "\\n\\n"
    
    if current_chunk:
        chunks.append(current_chunk.strip())
    
    return chunks
\`\`\`

### 3. Recursive Character Splitting
\`\`\`python
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separators=["\\n\\n", "\\n", ". ", " ", ""]
)
chunks = splitter.split_text(document)
\`\`\`

### Chunk Size Guidelines
| Document Type | Recommended Size | Overlap |
|---------------|------------------|---------|
| Technical Docs | 500-1000 | 100-200 |
| Legal Documents | 1000-1500 | 200-300 |
| Q&A/FAQ | 200-500 | 50-100 |
| Code | 500-800 | 100 |`,
    azureServices: ["Azure OpenAI Service"],
    estimatedTime: "2 hours",
    prerequisites: ["rag-001"]
  },
  {
    id: "rag-005",
    title: "Hybrid Search Implementation",
    category: "rag",
    difficulty: "hard",
    tags: ["genai", "rag", "vector-db", "azure"],
    shortDescription: "Combining vector and keyword search for better retrieval",
    problem: "Pure vector search may miss exact matches. Hybrid search combines semantic and keyword search.",
    implementation: `## Hybrid Search with Azure AI Search

### Architecture
\`\`\`
Query
  ├── Vector Search (Semantic)
  ├── Keyword Search (BM25)
  └── Reciprocal Rank Fusion → Results
\`\`\`

### Implementation
\`\`\`python
from azure.search.documents import SearchClient
from azure.search.documents.models import VectorizedQuery

def hybrid_search(query, query_embedding, top_k=10):
    vector_query = VectorizedQuery(
        vector=query_embedding,
        k_nearest_neighbors=top_k,
        fields="embedding"
    )
    
    results = search_client.search(
        search_text=query,  # Keyword search
        vector_queries=[vector_query],  # Vector search
        select=["id", "content", "title"],
        top=top_k,
        query_type="semantic",  # Enable semantic ranking
        semantic_configuration_name="my-semantic-config"
    )
    
    return list(results)
\`\`\`

### Reciprocal Rank Fusion (RRF)
\`\`\`python
def rrf_fusion(vector_results, keyword_results, k=60):
    scores = {}
    
    for rank, doc in enumerate(vector_results):
        scores[doc.id] = scores.get(doc.id, 0) + 1 / (k + rank + 1)
    
    for rank, doc in enumerate(keyword_results):
        scores[doc.id] = scores.get(doc.id, 0) + 1 / (k + rank + 1)
    
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)
\`\`\``,
    azureServices: ["Azure AI Search"],
    estimatedTime: "4 hours",
    prerequisites: ["rag-002", "rag-003"]
  },
  {
    id: "rag-006",
    title: "Advanced RAG Patterns",
    category: "rag",
    difficulty: "advanced",
    tags: ["genai", "rag", "agentic"],
    shortDescription: "Advanced patterns like self-query, HyDE, and multi-hop RAG",
    problem: "Basic RAG has limitations. Advanced patterns improve retrieval quality and handle complex queries.",
    implementation: `## Advanced RAG Patterns

### 1. Self-Query RAG
\`\`\`python
# LLM generates structured query from natural language
def self_query_rag(user_question):
    query_prompt = f"""
    Convert this question to a structured query:
    Question: {user_question}
    
    Output JSON:
    {{
        "search_query": "keywords to search",
        "filters": {{"date": "...", "category": "..."}},
        "sort_by": "relevance|date"
    }}
    """
    structured_query = llm(query_prompt)
    return vector_store.search(**json.loads(structured_query))
\`\`\`

### 2. HyDE (Hypothetical Document Embeddings)
\`\`\`python
def hyde_search(question):
    # Generate hypothetical answer
    hypo_answer = llm(f"Write a passage that answers: {question}")
    
    # Embed the hypothetical answer
    embedding = get_embedding(hypo_answer)
    
    # Search with hypothetical embedding
    return vector_store.search(embedding)
\`\`\`

### 3. Multi-Hop RAG
\`\`\`python
def multi_hop_rag(question, max_hops=3):
    context = []
    current_query = question
    
    for hop in range(max_hops):
        # Retrieve relevant docs
        docs = vector_store.search(current_query)
        context.extend(docs)
        
        # Check if we have enough info
        if is_answerable(question, context):
            break
        
        # Generate follow-up query
        current_query = llm(f"""
        Question: {question}
        Context so far: {context}
        What additional information do we need?
        """)
    
    return generate_answer(question, context)
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure AI Search"],
    estimatedTime: "6 hours",
    prerequisites: ["rag-005"]
  },
  {
    id: "rag-007",
    title: "RAG Evaluation Framework",
    category: "rag",
    difficulty: "hard",
    tags: ["genai", "rag", "production"],
    shortDescription: "Measuring and improving RAG system quality",
    problem: "Need to objectively measure retrieval quality, answer accuracy, and identify failure modes.",
    implementation: `## RAG Evaluation Metrics

### Key Metrics
1. **Retrieval Quality**
   - Hit Rate (Recall@K)
   - Mean Reciprocal Rank (MRR)
   - NDCG

2. **Generation Quality**
   - Faithfulness (no hallucination)
   - Answer Relevance
   - Context Relevance

### Evaluation Framework
\`\`\`python
class RAGEvaluator:
    def evaluate(self, test_set):
        results = {
            "retrieval_recall": [],
            "answer_relevance": [],
            "faithfulness": [],
            "latency": []
        }
        
        for item in test_set:
            # Time the query
            start = time.time()
            answer, retrieved_docs = self.rag.query(item["question"])
            latency = time.time() - start
            
            # Retrieval metrics
            recall = self.calc_recall(
                retrieved_docs, 
                item["relevant_docs"]
            )
            
            # Generation metrics (LLM as judge)
            relevance = self.judge_relevance(
                item["question"], answer
            )
            faithfulness = self.judge_faithfulness(
                answer, retrieved_docs
            )
            
            results["retrieval_recall"].append(recall)
            results["answer_relevance"].append(relevance)
            results["faithfulness"].append(faithfulness)
            results["latency"].append(latency)
        
        return {k: np.mean(v) for k, v in results.items()}
\`\`\``,
    azureServices: ["Azure OpenAI", "Azure ML"],
    estimatedTime: "4 hours",
    prerequisites: ["rag-005", "ms-002"]
  }
];

