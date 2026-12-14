# Data Model Specification

> **Status:** Proposed Relational Schema — Awaiting DB provisioning (`DEP-04`).

## Core Entities
1. **`categories`** (`id`, `slug`, `sort_order`, `image_url`) + **`category_translations`** (`category_id`, `locale`, `title`, `subtitle`, `description`).
2. **`products`** (`id`, `slug`, `category_id`, `featured`, `is_used`, `image_url`, `gallery_urls[]`, `status`, `updated_at`) + **`product_translations`** (`product_id`, `locale`, `name`, `tagline`, `short_description`, `full_description`, `highlights_json`, `seo_title`, `seo_description`) + **`product_specs`** (`id`, `product_id`, `sort_order`, `label_json`, `value_json`).
3. **`articles`** (`id`, `slug`, `type` ['blog'|'event'], `published_at`, `read_time_min`, `image_url`, `status`) + **`article_translations`** (`article_id`, `locale`, `title`, `category`, `excerpt`, `body_paragraphs_json`, `seo_title`, `seo_description`).
4. **`offices`** (`id`, `slug`, `phone`, `landline`, `extension`, `postal_code`, `working_hours`, `lat`, `lng`) + **`office_translations`** (`office_id`, `locale`, `city`, `role`, `address`).
5. **`representatives`** (`id`, `province_code`, `province_name_json`, `agent_name`, `phone`, `address_json`, `is_active`).
6. **`faqs`** (`id`, `category`, `sort_order`, `is_published`) + **`faq_translations`** (`faq_id`, `locale`, `question`, `answer`).
7. **`consultation_leads`** (`id`, `full_name`, `phone_normalized`, `machine_slug`, `description`, `locale`, `source_url`, `status`, `created_at`).
8. **`career_applications`** (`id`, `full_name`, `phone`, `email`, `role_category`, `gender`, `marital_status`, `housing_status`, `military_exemption`, `experience_summary`, `cv_storage_key`, `created_at`).
9. **`users`** (`id`, `email`, `password_hash`, `role` ['admin'|'editor'|'sales'|'hr'], `is_active`).
