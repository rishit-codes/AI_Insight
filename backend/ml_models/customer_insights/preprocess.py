import pandas as pd
from sklearn.preprocessing import StandardScaler

def load_and_preprocess_data(file_path: str, for_training: bool =True) -> pd.DataFrame:
    df = pd.read_csv(file_path)

    df = df.drop(columns=['CustomerID', 'Gender'], errors='ignore')
    df = df.dropna()

    if for_training:
        return df
    else :
        return df
    
def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
    df['Age_grp'] = pd.cut(df['Age'], bins=[0,25,45,65,100], labels= ['Young', 'Adult', 'Middle_Aged', 'Senior'])
    return df