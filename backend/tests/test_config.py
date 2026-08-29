from app.core.config import Settings
from app.main import app


def test_application_imports_with_safe_defaults() -> None:
    settings = Settings(_env_file=None)

    assert app.title == "PaperOS API"
    assert settings.database_url.startswith("postgresql+psycopg://")
    assert settings.redis_url.startswith("redis://")
