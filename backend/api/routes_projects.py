from fastapi import APIRouter, Depends, UploadFile, File
from gotrue import User
from . import deps

router = APIRouter()

@router.post("/upload")
async def handle_file_upload(
    file: UploadFile = File(...),
    current_user: User = Depends(deps.get_current_user),
):
    return {
        "status": "success",
        "message": f"Welcome, {current_user.email}! Your file '{file.filename}' has been uploaded."
    }