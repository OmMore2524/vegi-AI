import sys
import os

# Add the server directory to the path so we can import our models
sys.path.append(os.path.join(os.getcwd(), 'vegetable-analysis', 'server'))

from app import app
from database import db
from models.user import User
from models.history import AnalysisHistory
from werkzeug.security import generate_password_hash
from datetime import datetime, timedelta
import random

def seed_data():
    with app.app_context():
        # Create admin user if not exists
        admin = User.query.filter_by(username='admin').first()
        if not admin:
            admin = User(
                username='admin', 
                password=generate_password_hash('admin123', method='pbkdf2:sha256'),
                role='admin'
            )
            db.session.add(admin)
            db.session.commit()
            print("Admin user created: admin / admin123")
        else:
            print("Admin user already exists")

        # Add some dummy history if empty
        if AnalysisHistory.query.count() == 0:
            veggies = ['Tomato', 'Potato', 'Carrot', 'Bell Pepper', 'Cucumber']
            freshness_types = ['Fresh', 'Moderately Fresh', 'Spoiled']
            grades = ['A', 'B', 'C']
            diseases = ['Healthy', 'Healthy', 'Early Blight', 'Late Blight', 'Rotting']

            for i in range(15):
                veg = random.choice(veggies)
                hist = AnalysisHistory(
                    user_id=admin.id,
                    image_path=f"dummy_{i}.jpg",
                    vegetable_type=veg,
                    confidence=round(random.uniform(0.8, 0.99), 2),
                    freshness=random.choice(freshness_types),
                    quality_grade=random.choice(grades),
                    disease=random.choice(diseases),
                    created_at=datetime.utcnow() - timedelta(days=random.randint(0, 10))
                )
                db.session.add(hist)
            
            db.session.commit()
            print("Seeded 15 analysis records.")
        else:
            print("History already exists, skipping seed.")

if __name__ == "__main__":
    seed_data()
