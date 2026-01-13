from fastapi import FastAPI
import uvicorn

app = FastAPI()

@app.get("/predict/{user_id}")
async def predict_user_behavior(user_id: str):
    # Aquí es donde validas tu experiencia en IA/ML
    # Simulamos un modelo que predice el 'Score Crediticio' del usuario del banco
    prediction = {
        "user_id": user_id,
        "credit_score_prediction": 750,
        "status": "High Potential"
    }
    return prediction

if __name__ == "__main__":
    # Comando para arrancar el componente de IA
    uvicorn.run(app, host="0.0.0.0", port=8000)