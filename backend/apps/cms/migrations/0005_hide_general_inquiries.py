from django.db import migrations


def hide(apps, schema_editor):
    """The website-enquiries inbox used to be created as a public portfolio project."""
    apps.get_model("cms", "Project").objects.filter(
        name="General Inquiries", category__name="General"
    ).update(published=False, featured=False)


class Migration(migrations.Migration):
    dependencies = [("cms", "0004_seed_portfolio_projects")]
    operations = [migrations.RunPython(hide, migrations.RunPython.noop)]
