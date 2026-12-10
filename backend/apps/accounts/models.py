from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Administrator user for the Vamos a La India CMS (no public customer accounts)."""

    class Role(models.TextChoices):
        SUPERADMIN = "superadmin", "Super Administrator"
        EDITOR = "editor", "Content Editor"
        REVIEWER = "reviewer", "Content Reviewer"

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.EDITOR,
    )

    class Meta:
        db_table = "users"
        verbose_name = "Administrator"
        verbose_name_plural = "Administrators"

    def save(self, *args, **kwargs):
        if self.is_superuser:
            self.role = self.Role.SUPERADMIN
        super().save(*args, **kwargs)
