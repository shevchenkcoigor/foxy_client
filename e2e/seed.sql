-- The data e2e/*.spec.ts expects. Apply to an empty foxy_e2e database that has
-- all migrations; never to a database with real data.
INSERT INTO country (title, code)
VALUES ('Romania', 'RO');

INSERT INTO shipping_profile (title, country_id, postal_code, processing_time, shipping_upgrade_cost)
SELECT 'E2E', id, '010011', 2, 5.00
FROM country
WHERE code = 'RO';

INSERT INTO shipping_rate (shipping_profile_id, country_id, delivery_days_min, delivery_days_max)
SELECT id, NULL, 1, 5
FROM shipping_profile;

INSERT INTO item (title, meta_description, description, shipping_profile_id, price, slug, enabled)
SELECT v.title, v.title, v.title, p.id, v.price, v.slug, true
FROM (VALUES ('E2E Print', 20.00, 'e2e-print'),
             ('E2E Original', 100.00, 'e2e-original')) AS v (title, price, slug)
         CROSS JOIN shipping_profile p;

INSERT INTO media (src, item_id, sort, type, content_type)
SELECT slug || '.jpg', id, 1, 'image', 'image/jpeg'
FROM item;

INSERT INTO financial_details (tax_rate, gateway, gateway_merchant_id, merchant_id, merchant_name)
VALUES (0.20, 'example', 'exampleGatewayMerchantId', 'e2e', 'E2E Shop');

INSERT INTO page (title, slug, meta_description, description, enabled, canonical_url)
VALUES ('Home', 'home', 'Home', 'Home', true, 'http://localhost:5175/');
