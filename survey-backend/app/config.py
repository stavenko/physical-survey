from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://postgres:postgres@localhost:5432/surveys"
    algorithm_backend_url: str = "http://algorithm-backend:8081"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
