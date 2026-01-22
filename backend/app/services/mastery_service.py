import random
from typing import List, Dict

JEE_SYLLABUS = {
    "Mathematics": ["Sets & Functions", "Complex Numbers", "Quadratic Equations", "Matrices", "Permutations", "Binomial Thm", "Sequences", "Limits", "Calculus", "Vectors", "3D Geometry", "Probability"],
    "Physics": ["Units & Dims", "Kinematics", "Laws of Motion", "Work Energy", "Rotation", "Gravitation", "Solids & Fluids", "Thermodynamics", "Oscillations", "Waves", "Electrostatics", "Current", "Magnetism", "Optics", "Modern Physics"],
    "Chemistry": ["Atomic Structure", "Bonding", "States of Matter", "Thermodynamics", "Equilibrium", "Redox", "Hydrogen", "s-Block", "p-Block", "Organics", "Hydrocarbons", "Electrochemistry", "Kinetics", "Surface Chem", "Polymers"]
}

class MasteryService:
    def get_voxel_data(self) -> List[Dict]:
        data = []
        for subject, chapters in JEE_SYLLABUS.items():
            for idx, chapter in enumerate(chapters):
                rand_val = random.random()
                status = "locked"
                mastery = 0.0
                
                if rand_val > 0.8:
                    status = "mastered"
                    mastery = 0.8 + random.random() * 0.2
                elif rand_val > 0.6:
                    status = "decaying"
                    mastery = 0.4 + random.random() * 0.3
                elif rand_val > 0.3:
                    status = "unlocked"
                    mastery = 0.1 + random.random() * 0.4
                
                data.append({
                    "id": f"{subject[:3].lower()}_{idx}",
                    "subject": subject,
                    "chapter": chapter,
                    "mastery": round(mastery, 2),
                    "status": status
                })
        return data

mastery_service = MasteryService()
