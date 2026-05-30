from database import db
from datetime import datetime

class AnalysisHistory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    image_path = db.Column(db.String(255), nullable=False)
    vegetable_type = db.Column(db.String(50), nullable=False)
    confidence = db.Column(db.Float, nullable=False)
    freshness = db.Column(db.String(50), nullable=False)
    quality_grade = db.Column(db.String(10), nullable=False)
    disease = db.Column(db.String(100), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
