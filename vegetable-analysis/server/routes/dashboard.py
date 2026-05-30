from flask import Blueprint, jsonify
from database import db
from models.history import AnalysisHistory
from models.user import User
from routes.middleware import token_required

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/dashboard/stats', methods=['GET'])
@token_required
def get_stats(current_user):
    # Depending on role, we might return global stats vs personal stats
    # For now, let's return personal stats if user, or all if admin
    
    if current_user.role == 'admin':
        histories = AnalysisHistory.query.all()
        total_users = User.query.count()
    else:
        histories = AnalysisHistory.query.filter_by(user_id=current_user.id).all()
        total_users = 1 # Self

    total_analyses = len(histories)
    
    # Freshness
    freshness_dist = {'Fresh': 0, 'Moderately Fresh': 0, 'Spoiled': 0}
    for h in histories:
        if h.freshness in freshness_dist:
            freshness_dist[h.freshness] += 1
        elif h.freshness == 'Medium Fresh': # legacy support
             freshness_dist['Moderately Fresh'] += 1

    # Quality Grade
    grade_dist = {'A': 0, 'B': 0, 'C': 0}
    for h in histories:
        if h.quality_grade in grade_dist:
            grade_dist[h.quality_grade] += 1
            
    # Disease Summary
    disease_count = sum(1 for h in histories if h.disease and h.disease != 'Healthy')
    
    return jsonify({
        'total_analyses': total_analyses,
        'total_users': total_users,
        'freshness_distribution': freshness_dist,
        'grade_distribution': grade_dist,
        'disease_count': disease_count,
        'is_admin': current_user.role == 'admin'
    }), 200
