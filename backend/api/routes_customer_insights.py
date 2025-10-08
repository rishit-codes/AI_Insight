from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
import pandas as pd
import joblib
from supabase import Client 
from core.config import supabase
from core.security import get_current_user
from ..ml_models.customer_insights.preprocess import engineer_features


model_path = 'D:\AI_Insight\backend\ml_models\customer_insights\model.pkl'

try:
    ml_pipeline = joblib.load(model_path)
except:
    raise HTTPException(status_code=500, detail=" Model not found.")


router = APIRouter(prefix="/ml/customer_insights", tags=["Customer Insights"])

class CustomerInput(BaseModel):
    age : int
    annual_income : int
    spending_score : int

segment_desc = {
    0: "High income, low,spending: Conservative spenders - target with savings offers.",
    1: "Average income, Average spendings: Balanced - general promo's",
    2: "High income, high spending: Affluent - luxury upsell opportunities",
    3: "Low income, high spending: Impulse buyers - budget-friendly deals",
    4: "low income, low spending: price-sensistive - discounts andessentials"
}

@router.post("/predict")
async def predict_insights(input: CustomerInput, current_user= Depends(get_current_user)):
    try:
        data = pd.DataFrame({
            'Age' : [input.age],
            'Annual income (k$)' : [input.annual_income],
            'Spending score (1-100)' : [input.spending_score]
        })
        data = engineer_features(data)

        cluster = ml_pipeline.predict(data)

        description = segment_desc.get(cluster, "Unknown segment")

        response = supabase.table("customer_insights").insert({
            "user_id" : current_user.id,
            "age": input.age,
            "annual_income" : input.annual_income,
            "spending_score" : input.spending_score,
            "segment" : int(cluster),
            "description" : description
        }).execute()

        if hasattr(response, 'error') and response.error:
            raise HTTPException(status_code=500, detail="Failed to store insights")
        
        return {"segment": cluster, "description": description}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
            
