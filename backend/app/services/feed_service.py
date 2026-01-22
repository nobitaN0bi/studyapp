import random
from typing import List, Dict, Any

# Mock Feed Data Generator (Intersection Logic)
class FeedService:
    def get_feed_items(self) -> Dict[str, Any]:
        """
        Return feed grouped by type for frontend consumption.
        Frontend expects: { videos: [], questions: [], insights: [] }
        """
        videos = [
            {
                "id": "vid1",
                "title": "Integration Tricks",
                "thumbnail": "https://img.youtube.com/vi/qCLM7F3490M/maxresdefault.jpg",
                "subject": "Mathematics",
                "duration": "12:45",
                "chapter": "Calculus"
            },
            {
                "id": "vid2",
                "title": "Newton's Laws Visualized",
                "thumbnail": "https://img.youtube.com/vi/bX7j-XgG8Y8/maxresdefault.jpg",
                "subject": "Physics",
                "duration": "08:30",
                "chapter": "Mechanics"
            },
            {
                "id": "vid3",
                "title": "Organic Reactions Masterclass",
                "thumbnail": "https://img.youtube.com/vi/y-M3fQ68Y8g/maxresdefault.jpg",
                "subject": "Chemistry",
                "duration": "15:20",
                "chapter": "Organic Chemistry"
            },
        ]
        
        questions = [
            {
                "id": "q1",
                "title": "Solve: x² + 2x + 1 = 0",
                "content": "Find all values of x that satisfy this equation",
                "subject": "Mathematics",
                "chapter": "Quadratic Equations",
                "difficulty": "Easy"
            },
            {
                "id": "q2",
                "title": "Explain VSEPR Theory",
                "content": "Describe the VSEPR theory and predict the shape of H2O",
                "subject": "Chemistry",
                "chapter": "Chemical Bonding",
                "difficulty": "Hard"
            },
            {
                "id": "q3",
                "title": "Calculate projectile range",
                "content": "A ball is thrown at 45° with velocity 20m/s. Find the range.",
                "subject": "Physics",
                "chapter": "Kinematics",
                "difficulty": "Medium"
            },
        ]
        
        insights = [
            {"id": "i1", "type": "tip", "content": "Focus on Integration by Parts - it appears frequently in JEE!"},
            {"id": "i2", "type": "reminder", "content": "You have 3 flashcards due for review today."},
            {"id": "i3", "type": "alert", "content": "You haven't revised 'Thermodynamics' in 3 days."},
        ]
        
        return {
            "videos": videos,
            "questions": questions,
            "insights": insights
        }

feed_service = FeedService()
