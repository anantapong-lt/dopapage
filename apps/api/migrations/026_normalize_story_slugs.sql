BEGIN;

-- Story URLs become lowercase words joined by "-" (same rule as normalizeStorySlug in the apps).
-- Keep the old slugs so the change can be reverted by hand.
CREATE TABLE stories_slug_backup_026 AS
SELECT id, slug, NOW() AS backed_up_at FROM stories;

UPDATE stories
SET slug = LEFT(
    REGEXP_REPLACE(
      REGEXP_REPLACE(
        REGEXP_REPLACE(LOWER(slug), '[''’‘`]', '', 'g'),
        '[^[:alnum:]]+', '-', 'g'),
      '^-+|-+$', '', 'g'),
    200)
WHERE deleted_at IS NULL
  AND (slug !~ '^[[:alnum:]]+(-[[:alnum:]]+)*$' OR slug <> LOWER(slug));

INSERT INTO schema_migrations (version) VALUES ('026_normalize_story_slugs');

COMMIT;
