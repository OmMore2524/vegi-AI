import cv2
import numpy as np
import random
# import torch # Ready to be un-commented when using real models

# Mock database of nutrition
NUTRITION_DB = {
    'Tomato': {'calories': 18, 'protein': 0.9, 'carbs': 3.9, 'fiber': 1.2, 'vitamins': 'A, C, K', 'minerals': 'Potassium'},
    'Potato': {'calories': 77, 'protein': 2.0, 'carbs': 17.5, 'fiber': 2.2, 'vitamins': 'C, B6', 'minerals': 'Potassium, Iron'},
    'Carrot': {'calories': 41, 'protein': 0.9, 'carbs': 9.6, 'fiber': 2.8, 'vitamins': 'A, K, C', 'minerals': 'Calcium'},
    'Bell Pepper': {'calories': 20, 'protein': 0.9, 'carbs': 4.6, 'fiber': 1.7, 'vitamins': 'C, A, B6', 'minerals': 'Iron'},
    'Cucumber': {'calories': 15, 'protein': 0.6, 'carbs': 3.6, 'fiber': 0.5, 'vitamins': 'K, C', 'minerals': 'Magnesium'}
}

DISEASES = {
    'Tomato': ['Early Blight', 'Late Blight', 'Healthy'],
    'Potato': ['Early Blight', 'Late Blight', 'Healthy'],
    'Carrot': ['Leaf Blight', 'Healthy'],
    'Bell Pepper': ['Bacterial Spot', 'Healthy'],
    'Cucumber': ['Downy Mildew', 'Healthy']
}

def analyze_image(image_path):
    """
    Mock ML inference function.
    Reads image using OpenCV, but returns generated predictions.
    Replace with actual PyTorch/TF logic later.
    """
    try:
        # Just to ensure OpenCV works and image is readable
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError("Invalid image file")
            
        # Simulate model prediction
        vegetables = list(NUTRITION_DB.keys())
        predicted_type = random.choice(vegetables)
        confidence = round(random.uniform(0.75, 0.99), 2)
        
        freshness_categories = ['Fresh', 'Medium Fresh', 'Spoiled']
        freshness = random.choice(freshness_categories)
        
        grade_categories = ['A', 'B', 'C']
        grade = random.choice(grade_categories)
        
        disease_categories = DISEASES.get(predicted_type, ['Healthy'])
        disease = random.choice(disease_categories)
        
        # Construct the response
        results = {
            'type': predicted_type,
            'confidence': confidence,
            'freshness': freshness,
            'grade': grade,
            'disease': disease if disease != 'Healthy' else None,
            'nutrition': NUTRITION_DB.get(predicted_type, {})
        }
        
        return results
    except Exception as e:
        print(f"Error in inference: {e}")
        raise e
