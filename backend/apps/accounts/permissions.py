from django.contrib.auth.models import Group, Permission
from django.contrib.contenttypes.models import ContentType

ROLE_GROUPS = {
    "Super Admin": "__all__",
    "Content Editor": [
        ("catalog", "category"),
        ("catalog", "product"),
        ("catalog", "productspec"),
        ("catalog", "certification"),
        ("content", "article"),
        ("content", "event"),
        ("content", "faqitem"),
        ("content", "office"),
        ("content", "staffcontact"),
        ("content", "representative"),
        ("content", "mediaasset"),
        ("core", "translationoverride"),
        ("core", "seometadata"),
        ("core", "redirectrule"),
    ],
    "Sales Manager": [
        ("leads", "consultationlead"),
    ],
    "HR Manager": [
        ("leads", "careerapplication"),
    ],
}


def ensure_rbac_groups() -> None:
    for role_name, targets in ROLE_GROUPS.items():
        group, _ = Group.objects.get_or_create(name=role_name)
        if targets == "__all__":
            group.permissions.set(Permission.objects.all())
            continue

        perms = []
        for app_label, model_name in targets:
            try:
                ct = ContentType.objects.get(app_label=app_label, model=model_name)
                perms.extend(Permission.objects.filter(content_type=ct))
            except ContentType.DoesNotExist:
                continue

        # Sales Manager can also view catalog/content read-only
        if role_name == "Sales Manager":
            for app_label, model_name in [("catalog", "product"), ("catalog", "category"), ("content", "office"), ("content", "representative")]:
                try:
                    ct = ContentType.objects.get(app_label=app_label, model=model_name)
                    perms.extend(Permission.objects.filter(content_type=ct, codename__startswith="view_"))
                except ContentType.DoesNotExist:
                    continue

        group.permissions.set(perms)
