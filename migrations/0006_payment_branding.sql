ALTER TABLE payment_methods ADD COLUMN logo_key TEXT;
ALTER TABLE payment_methods ADD COLUMN qr_key TEXT;
ALTER TABLE payment_methods ADD COLUMN bank_name TEXT NOT NULL DEFAULT '';
ALTER TABLE payment_methods ADD COLUMN iban TEXT NOT NULL DEFAULT '';
ALTER TABLE payment_methods ADD COLUMN brand_color TEXT NOT NULL DEFAULT '#087BFF';
UPDATE payment_methods SET brand_color='#2FB34A' WHERE code='easypaisa';
UPDATE payment_methods SET brand_color='#D6212A' WHERE code='jazzcash';
UPDATE payment_methods SET brand_color='#0B3D91' WHERE code='bank_transfer';
UPDATE payment_methods SET brand_color='#1B5E9B' WHERE code='payfast';
