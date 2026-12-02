BEGIN;

-- The unique slug index also covers soft-deleted stories, so their URLs could never be reused.
-- Rename the slug of every deleted story (new deletions do this themselves) to free the original URL.
UPDATE stories
SET slug = LEFT(slug, 200) || '-deleted-' || LEFT(REPLACE(id::TEXT, '-', ''), 12)
WHERE deleted_at IS NOT NULL
  AND slug NOT LIKE '%-deleted-%';

INSERT INTO schema_migrations (version) VALUES ('025_release_deleted_story_slugs');

COMMIT;
