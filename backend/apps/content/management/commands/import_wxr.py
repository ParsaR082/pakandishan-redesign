import re
import xml.etree.ElementTree as ET
from datetime import datetime
from django.core.management.base import BaseCommand, CommandError
from django.utils.html import strip_tags
from apps.content.models import Article

NS = {
    "wp": "http://wordpress.org/export/1.2/",
    "content": "http://purl.org/rss/1.0/modules/content/",
    "excerpt": "http://wordpress.org/export/1.2/excerpt/",
}


class Command(BaseCommand):
    help = "Import published WordPress blog posts from a WXR XML export file."

    def add_arguments(self, parser):
        parser.add_argument("xml_path", type=str, help="Path to WordPress WXR XML file")

    def handle(self, *args, **options):
        xml_path = options["xml_path"]
        try:
            tree = ET.parse(xml_path)
        except Exception as exc:
            raise CommandError(f"Failed to parse WXR XML: {exc}") from exc

        root = tree.getroot()
        channel = root.find("channel")
        if channel is None:
            raise CommandError("Invalid WXR file: missing <channel>.")

        imported = 0
        for item in channel.findall("item"):
            post_type = item.findtext("wp:post_type", default="", namespaces=NS)
            status = item.findtext("wp:status", default="", namespaces=NS)
            if post_type != "post" or status != "publish":
                continue

            post_id = item.findtext("wp:post_id", default="", namespaces=NS)
            slug = item.findtext("wp:post_name", default="", namespaces=NS) or f"article-{post_id}"
            title = (item.findtext("title") or "").strip()
            raw_body = item.findtext("content:encoded", default="", namespaces=NS) or ""
            raw_excerpt = item.findtext("excerpt:encoded", default="", namespaces=NS) or ""
            post_date = item.findtext("wp:post_date", default="", namespaces=NS)

            try:
                dt = datetime.strptime(post_date[:10], "%Y-%m-%d").date()
            except Exception:
                dt = datetime.utcnow().date()

            clean_paragraphs = [
                " ".join(strip_tags(p).split())
                for p in re.split(r"</p>|\n{2,}", raw_body)
                if strip_tags(p).strip()
            ]
            excerpt_clean = " ".join(strip_tags(raw_excerpt).split()) or (
                clean_paragraphs[0][:220] if clean_paragraphs else title
            )
            read_time = max(2, min(15, sum(len(p.split()) for p in clean_paragraphs) // 180 or 4))

            Article.objects.update_or_create(
                slug=slug[:120],
                defaults={
                    "published_at": dt,
                    "read_time_min": read_time,
                    "category": {"fa": "مقالات فنی", "en": "Technical Articles"},
                    "title": {"fa": title, "en": title},
                    "excerpt": {"fa": excerpt_clean, "en": excerpt_clean},
                    "paragraphs": {"fa": clean_paragraphs, "en": clean_paragraphs},
                    "status": "published",
                },
            )
            imported += 1

        self.stdout.write(self.style.SUCCESS(f"Imported/updated {imported} published WordPress posts."))
