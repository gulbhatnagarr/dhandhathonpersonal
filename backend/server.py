from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import bcrypt
import jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Secret
JWT_SECRET = os.environ.get('JWT_SECRET', 'dhandhathon-secret-key-2024')
JWT_ALGORITHM = "HS256"

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

security = HTTPBearer()

# ==================== MODELS ====================

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    college: str
    phone: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: str
    college: str
    phone: str
    created_at: str

class TaskCreate(BaseModel):
    title: str
    description: str
    category: str  # coding, marketing, social_media, web_dev, app_dev
    difficulty: str  # easy, medium, hard
    points: int
    deadline: Optional[str] = None

class TaskResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    description: str
    category: str
    difficulty: str
    points: int
    deadline: Optional[str]
    created_at: str

class RewardCreate(BaseModel):
    title: str
    description: str
    image_url: Optional[str] = None
    rank: int

class RewardResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    description: str
    image_url: Optional[str]
    rank: int

class TaskSubmission(BaseModel):
    task_id: str
    submission_url: str
    notes: Optional[str] = None

class SubmissionResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    task_id: str
    user_id: str
    submission_url: str
    notes: Optional[str]
    status: str
    submitted_at: str

# ==================== AUTH HELPERS ====================

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_token(user_id: str, email: str) -> str:
    payload = {
        "user_id": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc).timestamp() + 86400 * 7  # 7 days
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user = await db.users.find_one({"id": payload["user_id"]}, {"_id": 0, "password": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ==================== AUTH ROUTES ====================

@api_router.post("/auth/register")
async def register(user: UserCreate):
    # Check if user exists
    existing = await db.users.find_one({"email": user.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(uuid.uuid4())
    user_doc = {
        "id": user_id,
        "name": user.name,
        "email": user.email,
        "password": hash_password(user.password),
        "college": user.college,
        "phone": user.phone,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.users.insert_one(user_doc)
    
    token = create_token(user_id, user.email)
    
    return {
        "token": token,
        "user": {
            "id": user_id,
            "name": user.name,
            "email": user.email,
            "college": user.college,
            "phone": user.phone
        }
    }

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    token = create_token(user["id"], user["email"])
    
    return {
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "college": user["college"],
            "phone": user["phone"]
        }
    }

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return current_user

# ==================== TASKS ROUTES ====================

@api_router.get("/tasks", response_model=List[TaskResponse])
async def get_tasks(category: Optional[str] = None):
    query = {}
    if category:
        query["category"] = category
    
    tasks = await db.tasks.find(query, {"_id": 0}).to_list(100)
    return tasks

@api_router.get("/tasks/{task_id}", response_model=TaskResponse)
async def get_task(task_id: str):
    task = await db.tasks.find_one({"id": task_id}, {"_id": 0})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@api_router.post("/tasks", response_model=TaskResponse)
async def create_task(task: TaskCreate):
    task_id = str(uuid.uuid4())
    task_doc = {
        "id": task_id,
        **task.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.tasks.insert_one(task_doc)
    del task_doc["_id"]
    return task_doc

@api_router.put("/tasks/{task_id}", response_model=TaskResponse)
async def update_task(task_id: str, task: TaskCreate):
    result = await db.tasks.update_one(
        {"id": task_id},
        {"$set": task.model_dump()}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    
    updated = await db.tasks.find_one({"id": task_id}, {"_id": 0})
    return updated

@api_router.delete("/tasks/{task_id}")
async def delete_task(task_id: str):
    result = await db.tasks.delete_one({"id": task_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted"}

# ==================== SUBMISSIONS ROUTES ====================

@api_router.post("/submissions", response_model=SubmissionResponse)
async def submit_task(submission: TaskSubmission, current_user: dict = Depends(get_current_user)):
    # Check if task exists
    task = await db.tasks.find_one({"id": submission.task_id})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    submission_id = str(uuid.uuid4())
    submission_doc = {
        "id": submission_id,
        "task_id": submission.task_id,
        "user_id": current_user["id"],
        "submission_url": submission.submission_url,
        "notes": submission.notes,
        "status": "pending",
        "submitted_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.submissions.insert_one(submission_doc)
    del submission_doc["_id"]
    return submission_doc

@api_router.get("/submissions/my", response_model=List[SubmissionResponse])
async def get_my_submissions(current_user: dict = Depends(get_current_user)):
    submissions = await db.submissions.find(
        {"user_id": current_user["id"]}, 
        {"_id": 0}
    ).to_list(100)
    return submissions

# ==================== REWARDS ROUTES ====================

@api_router.get("/rewards", response_model=List[RewardResponse])
async def get_rewards():
    rewards = await db.rewards.find({}, {"_id": 0}).sort("rank", 1).to_list(20)
    return rewards

@api_router.post("/rewards", response_model=RewardResponse)
async def create_reward(reward: RewardCreate):
    reward_id = str(uuid.uuid4())
    reward_doc = {
        "id": reward_id,
        **reward.model_dump()
    }
    await db.rewards.insert_one(reward_doc)
    del reward_doc["_id"]
    return reward_doc

@api_router.put("/rewards/{reward_id}", response_model=RewardResponse)
async def update_reward(reward_id: str, reward: RewardCreate):
    result = await db.rewards.update_one(
        {"id": reward_id},
        {"$set": reward.model_dump()}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Reward not found")
    
    updated = await db.rewards.find_one({"id": reward_id}, {"_id": 0})
    return updated

@api_router.delete("/rewards/{reward_id}")
async def delete_reward(reward_id: str):
    result = await db.rewards.delete_one({"id": reward_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Reward not found")
    return {"message": "Reward deleted"}

# ==================== SEED DATA ====================

@api_router.post("/seed")
async def seed_data():
    # Seed tasks
    tasks_count = await db.tasks.count_documents({})
    if tasks_count == 0:
        sample_tasks = [
            {
                "id": str(uuid.uuid4()),
                "title": "Build a REST API",
                "description": "Create a RESTful API with authentication, CRUD operations for a blog platform. Include proper error handling and documentation.",
                "category": "coding",
                "difficulty": "medium",
                "points": 500,
                "deadline": "2024-02-15",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Social Media Campaign",
                "description": "Design and execute a social media marketing campaign for ServeSmile. Create engaging content for Instagram, Twitter, and LinkedIn.",
                "category": "marketing",
                "difficulty": "easy",
                "points": 300,
                "deadline": "2024-02-20",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Viral Reel Creation",
                "description": "Create 5 viral-worthy reels promoting Dhandhathon. Focus on Indian youth culture and coding humor.",
                "category": "social_media",
                "difficulty": "medium",
                "points": 400,
                "deadline": "2024-02-18",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "E-commerce Landing Page",
                "description": "Design and develop a responsive landing page for an e-commerce startup. Must include hero section, features, testimonials, and CTA.",
                "category": "web_dev",
                "difficulty": "hard",
                "points": 600,
                "deadline": "2024-02-25",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Flutter Expense Tracker",
                "description": "Build a cross-platform expense tracker app using Flutter. Include features like categories, charts, and export functionality.",
                "category": "app_dev",
                "difficulty": "hard",
                "points": 700,
                "deadline": "2024-02-28",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Algorithm Challenge",
                "description": "Solve 10 algorithmic problems covering arrays, trees, and dynamic programming. Submit solutions with time complexity analysis.",
                "category": "coding",
                "difficulty": "hard",
                "points": 800,
                "deadline": "2024-02-22",
                "created_at": datetime.now(timezone.utc).isoformat()
            }
        ]
        await db.tasks.insert_many(sample_tasks)
    
    # Seed rewards
    rewards_count = await db.rewards.count_documents({})
    if rewards_count == 0:
        sample_rewards = [
            {
                "id": str(uuid.uuid4()),
                "title": "iPhone 15 Pro Max",
                "description": "The grand prize - Apple iPhone 15 Pro Max 256GB",
                "image_url": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
                "rank": 1
            },
            {
                "id": str(uuid.uuid4()),
                "title": "MacBook Air M3",
                "description": "Apple MacBook Air with M3 chip - 13 inch",
                "image_url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
                "rank": 2
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Cash Prize ₹50,000",
                "description": "Direct bank transfer of ₹50,000",
                "image_url": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400",
                "rank": 3
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Internship at ServeSmile",
                "description": "3-month paid internship opportunity at ServeSmile HQ",
                "image_url": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400",
                "rank": 4
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Mentorship Program",
                "description": "1-on-1 mentorship with industry experts for 6 months",
                "image_url": "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400",
                "rank": 5
            }
        ]
        await db.rewards.insert_many(sample_rewards)
    
    return {"message": "Data seeded successfully"}

# ==================== HEALTH CHECK ====================

@api_router.get("/")
async def root():
    return {"message": "Dhandhathon API is running!"}

@api_router.get("/health")
async def health():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
