from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def get_health():
    return {
        "status": "ok",
        "service": "codetoon-backend",
        "version": "0.1.0",
    }
