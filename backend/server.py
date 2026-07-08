from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
import jwt
import hashlib

from legal_content import SEED_PAGES

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT config
JWT_SECRET = os.environ.get('JWT_SECRET', 'digitalhub-super-secret-key-change-in-production')
JWT_ALGO = 'HS256'
JWT_EXPIRY_HOURS = 24

# Default admin credentials
DEFAULT_ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
DEFAULT_ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')

app = FastAPI(title="DigitalHub API")
api_router = APIRouter(prefix="/api")

# ---------- Models ----------
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    token: str
    username: str

class Page(BaseModel):
    slug: str
    title: str
    content: str
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PageUpdate(BaseModel):
    title: Optional[str] = None
    content: str

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: Optional[str] = None
    message: str

class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: Optional[str] = None
    message: str
    status: str = "new"
    created_at: datetime = Field(default_factory=datetime.utcnow)

class PurchaseCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    amount: float = 299.0

class Purchase(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_id: str = Field(default_factory=lambda: f"DH-{uuid.uuid4().hex[:8].upper()}")
    name: str
    email: str
    phone: Optional[str] = None
    amount: float = 299.0
    status: str = "pending"  # pending, completed, failed
    created_at: datetime = Field(default_factory=datetime.utcnow)

# ---------- Helpers ----------
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_token(username: str) -> str:
    payload = {
        "username": username,
        "exp": datetime.utcnow() + timedelta(hours=JWT_EXPIRY_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)

async def verify_admin(authorization: Optional[str] = Header(None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid Authorization header")
    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGO])
        return payload.get("username")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

def serialize(doc):
    if not doc:
        return None
    doc.pop("_id", None)
    return doc

# ---------- Root ----------
@api_router.get("/")
async def root():
    return {"message": "DigitalHub API", "status": "ok"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.dict())
    await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    docs = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**d) for d in docs]

# ---------- Legal Pages (Public) ----------
@api_router.get("/pages/{slug}")
async def get_page(slug: str):
    page = await db.pages.find_one({"slug": slug})
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    return serialize(page)

@api_router.get("/pages")
async def list_pages():
    pages = await db.pages.find({}, {"content": 0}).to_list(100)
    return [serialize(p) for p in pages]

# ---------- Contact Form (Public) ----------
@api_router.post("/contact")
async def submit_contact(input: ContactCreate):
    contact = Contact(**input.dict())
    await db.contacts.insert_one(contact.dict())
    return {"success": True, "message": "Thanks! We'll get back to you within 24 hours.", "id": contact.id}

# ---------- Purchases (Public) ----------
@api_router.post("/purchases")
async def create_purchase(input: PurchaseCreate):
    purchase = Purchase(**input.dict())
    # Mock payment flow - mark as completed immediately (in real app, this would be after Razorpay callback)
    purchase.status = "completed"
    await db.purchases.insert_one(purchase.dict())
    return {
        "success": True,
        "order_id": purchase.order_id,
        "download_url": f"https://drive.google.com/mock-download-{purchase.order_id}",
        "message": "Payment successful! Download links sent to your email."
    }

# ---------- Admin: Login ----------
@api_router.post("/admin/login", response_model=LoginResponse)
async def admin_login(input: LoginRequest):
    # Check DB first
    admin = await db.admins.find_one({"username": input.username})
    if admin:
        if admin["password_hash"] != hash_password(input.password):
            raise HTTPException(status_code=401, detail="Invalid credentials")
    else:
        # Fallback to default admin (bootstrap)
        if input.username != DEFAULT_ADMIN_USERNAME or input.password != DEFAULT_ADMIN_PASSWORD:
            raise HTTPException(status_code=401, detail="Invalid credentials")
        # Seed default admin
        await db.admins.insert_one({
            "username": DEFAULT_ADMIN_USERNAME,
            "password_hash": hash_password(DEFAULT_ADMIN_PASSWORD),
            "created_at": datetime.utcnow(),
        })

    token = create_token(input.username)
    return LoginResponse(token=token, username=input.username)

@api_router.get("/admin/me")
async def admin_me(username: str = Depends(verify_admin)):
    return {"username": username}

# ---------- Admin: Pages ----------
@api_router.put("/admin/pages/{slug}")
async def update_page(slug: str, input: PageUpdate, username: str = Depends(verify_admin)):
    update_data = {"content": input.content, "updated_at": datetime.utcnow()}
    if input.title:
        update_data["title"] = input.title
    result = await db.pages.update_one({"slug": slug}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Page not found")
    updated = await db.pages.find_one({"slug": slug})
    return serialize(updated)

# ---------- Admin: Contacts ----------
@api_router.get("/admin/contacts")
async def list_contacts(username: str = Depends(verify_admin)):
    docs = await db.contacts.find().sort("created_at", -1).to_list(500)
    return [serialize(d) for d in docs]

@api_router.patch("/admin/contacts/{contact_id}")
async def update_contact_status(contact_id: str, status: str, username: str = Depends(verify_admin)):
    result = await db.contacts.update_one({"id": contact_id}, {"$set": {"status": status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"success": True}

@api_router.delete("/admin/contacts/{contact_id}")
async def delete_contact(contact_id: str, username: str = Depends(verify_admin)):
    result = await db.contacts.delete_one({"id": contact_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"success": True}

# ---------- Admin: Purchases ----------
@api_router.get("/admin/purchases")
async def list_purchases(username: str = Depends(verify_admin)):
    docs = await db.purchases.find().sort("created_at", -1).to_list(1000)
    return [serialize(d) for d in docs]

# ---------- Admin: Stats ----------
@api_router.get("/admin/stats")
async def admin_stats(username: str = Depends(verify_admin)):
    total_purchases = await db.purchases.count_documents({"status": "completed"})
    total_contacts = await db.contacts.count_documents({})
    new_contacts = await db.contacts.count_documents({"status": "new"})
    # revenue
    pipeline = [
        {"$match": {"status": "completed"}},
        {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
    ]
    revenue_cursor = db.purchases.aggregate(pipeline)
    revenue_docs = await revenue_cursor.to_list(1)
    revenue = revenue_docs[0]["total"] if revenue_docs else 0
    return {
        "total_purchases": total_purchases,
        "total_revenue": revenue,
        "total_contacts": total_contacts,
        "new_contacts": new_contacts,
    }

# ---------- Startup ----------
@app.on_event("startup")
async def seed_data():
    # Seed legal pages if not present
    for page in SEED_PAGES:
        existing = await db.pages.find_one({"slug": page["slug"]})
        if not existing:
            doc = {**page, "updated_at": datetime.utcnow()}
            await db.pages.insert_one(doc)
    logger.info("Seed complete. Legal pages ready.")

# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
