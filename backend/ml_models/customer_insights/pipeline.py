from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import KMeans
from sklearn.compose import ColumnTransformer

def get_clustering_pipeline(n_clusters: int = 5) -> Pipeline:
    
    numeric_features = ['Age' ,'Annual Income (k$)', 'Spending Score (1-100)']
    categorical_fetaures = ['Age_grp']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(drop='first'), categorical_fetaures)
        ]
    )

    pipeline = Pipeline([
        ('preprocessor', preprocessor),
        ('kmeans' , KMeans(n_clusters=n_clusters, random_state=42, n_init=10 ))
    ])
    return pipeline

def get_classification_pipeline() -> Pipeline:

    numeric_features = ['Age' ,'Annual Income (k$)', 'Spending Score (1-100)']
    categorical_fetaures = ['Age_grp']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(drop='first'), categorical_fetaures)
        ]
    )

    pipeline = Pipeline([
        ('scaler' , StandardScaler()),
        ('classifier' , RandomForestClassifier(n_estimators=100, random_state=42))
    ])
    return pipeline
