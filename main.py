from fastapi import FastAPI, Request

app = FastAPI()

@app.get("/")
def root():
    return {"status": "API FUNCIONANDO CORRECTAMENTE"}

@app.get("/api/v1/users")
def get_users():
    return {
        "ok": True,
        "data": [
            {
                "user_id": 1,
                "user_fullname": "Ameny Villegas",
                "user_email": "amenyvillegas02gmail.com",
                "user_status": True,
                "user_createdAt": "2026-01-12T13:24:33",
                "user_updatedAt": "2026-01-12T13:56:04",
                "user_img_profile": "https://example.com/img1.png"
            },
            {
                "user_id": 2,
                "user_fullname": "Ramses Huerta",
                "user_email": "amenyvillegas03gmail.com",
                "user_status": False,
                "user_createdAt": "2026-01-12T15:45:32",
                "user_updatedAt": "2026-01-12T15:58:12",
                "user_img_profile": "https://example.com/img2.png"
            }
        ]
    }

@app.post("/api/v1/users")
async def create_user(request: Request):
    body = await request.json()
    return {
        "ok": True,
        "message": "Usuario recibido correctamente",
        "data": body
    }
