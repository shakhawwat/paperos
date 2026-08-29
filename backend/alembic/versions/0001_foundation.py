"""Establish the empty PaperOS migration baseline.

Revision ID: 0001_foundation
Revises:
Create Date: 2026-08-30
"""

from collections.abc import Sequence

revision: str = "0001_foundation"
down_revision: str | Sequence[str] | None = None
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Keep the foundation schema empty until product modules own tables."""


def downgrade() -> None:
    """Remove no schema objects because this baseline creates none."""
