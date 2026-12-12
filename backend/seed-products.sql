-- Sample products. Safe to run more than once: a name that already exists is skipped.
-- Needs the description column (the backend adds it when it starts; see setup.sql).
USE hyper;

INSERT INTO products (name, category, price, img, description)
  SELECT 'Compact Earbuds', 'Earbuds', 34.99, '/uploads/sample-earbuds-1.jpg', 'Lightweight earbuds with a pocket charging case and touch controls.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Compact Earbuds');
INSERT INTO products (name, category, price, img, description)
  SELECT 'White Desktop Speaker', 'Speakers', 59.99, '/uploads/sample-speakers-1.jpg', 'Slim wireless speaker with balanced stereo sound for your desk.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'White Desktop Speaker');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Creator Pro Laptop', 'Laptops', 1499.00, '/uploads/sample-laptops-1.jpg', 'Sharp, colourful display and plenty of power for creative work.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Creator Pro Laptop');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Square Smartwatch', 'Watches', 129.99, '/uploads/sample-watches-1.jpg', 'Shows time, notifications and activity on a bright screen.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Square Smartwatch');
INSERT INTO products (name, category, price, img, description)
  SELECT 'DSLR with 50mm Lens', 'Camera', 649.00, '/uploads/sample-camera-1.jpg', 'Crisp photos and soft backgrounds for portraits.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'DSLR with 50mm Lens');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Slim Touch Mouse', 'Mouse', 79.00, '/uploads/sample-mouse-1.jpg', 'Low-profile white mouse with a smooth touch surface.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Slim Touch Mouse');
INSERT INTO products (name, category, price, img, description)
  SELECT '4GB Slide USB Drive', 'USB', 6.99, '/uploads/sample-usb-1.jpg', 'Slide-out connector, so there is no cap to lose.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = '4GB Slide USB Drive');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Leather Headphones', 'Headsets', 199.00, '/uploads/sample-headsets-1.jpg', 'Metal cups and a padded leather band for long listening.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Leather Headphones');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Navy Sport Earbuds', 'Earbuds', 49.99, '/uploads/sample-earbuds-2.jpg', 'Secure-fit earbuds in matte navy with a slim charging case.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Navy Sport Earbuds');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Round Studio Speaker', 'Speakers', 149.00, '/uploads/sample-speakers-2.jpg', 'Disc-shaped speaker that fills a room with warm, clear sound.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Round Studio Speaker');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Aluminium Ultrabook', 'Laptops', 999.00, '/uploads/sample-laptops-2.jpg', 'Thin metal body with all-day battery for work and study.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Aluminium Ultrabook');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Fitness Smartwatch', 'Watches', 249.00, '/uploads/sample-watches-2.jpg', 'Tracks workouts and heart rate with a soft sport band.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Fitness Smartwatch');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Retro Compact Camera', 'Camera', 799.00, '/uploads/sample-camera-2.jpg', 'Vintage-style body with a fixed lens and manual dials.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Retro Compact Camera');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Grey Wireless Mouse', 'Mouse', 24.99, '/uploads/sample-mouse-2.jpg', 'Comfortable wireless mouse with a precise scroll wheel.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Grey Wireless Mouse');
INSERT INTO products (name, category, price, img, description)
  SELECT '32GB Slider Drive', 'USB', 11.99, '/uploads/sample-usb-2.jpg', 'Bright retractable drive that is easy to find.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = '32GB Slider Drive');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Open-Back Headphones', 'Headsets', 159.00, '/uploads/sample-headsets-2.jpg', 'Natural, spacious sound for mixing and music at home.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Open-Back Headphones');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Wired In-Ear Earphones', 'Earbuds', 14.99, '/uploads/sample-earbuds-3.jpg', 'Comfortable in-ear tips with an inline microphone for calls.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Wired In-Ear Earphones');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Retro Portable Speaker', 'Speakers', 169.99, '/uploads/sample-speakers-3.jpg', 'Vintage-style portable speaker with a textured front grille.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Retro Portable Speaker');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Everyday Laptop', 'Laptops', 749.00, '/uploads/sample-laptops-3.jpg', 'Easy to carry everywhere, ideal for browsing and documents.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Everyday Laptop');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Classic Analog Watch', 'Watches', 89.00, '/uploads/sample-watches-3.jpg', 'Minimal silver dial with a brown leather strap.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Classic Analog Watch');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Premium Compact', 'Camera', 1099.00, '/uploads/sample-camera-3.jpg', 'Solid compact camera with a zoom lens and pop-up viewfinder.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Premium Compact');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Clear Wireless Mouse', 'Mouse', 29.99, '/uploads/sample-mouse-3.jpg', 'See-through shell that shows the parts inside.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Clear Wireless Mouse');
INSERT INTO products (name, category, price, img, description)
  SELECT '16GB Metal USB Drive', 'USB', 8.99, '/uploads/sample-usb-3.jpg', 'Sturdy metal casing with a protective cap.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = '16GB Metal USB Drive');
INSERT INTO products (name, category, price, img, description)
  SELECT 'White & Gold Wireless', 'Headsets', 179.00, '/uploads/sample-headsets-3.jpg', 'Soft cushions and cable-free listening.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'White & Gold Wireless');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Wireless Stem Earbuds', 'Earbuds', 129.00, '/uploads/sample-earbuds-4.jpg', 'Open-fit stem earbuds with clear calls and quick pairing.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Wireless Stem Earbuds');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Mini Travel Speaker', 'Speakers', 22.99, '/uploads/sample-speakers-4.jpg', 'Small, light speaker with surprisingly loud sound for travel.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Mini Travel Speaker');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Business Laptop', 'Laptops', 1199.00, '/uploads/sample-laptops-4.jpg', 'Fast multitasking with a roomy screen for reports and data.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Business Laptop');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Leather Field Watch', 'Watches', 119.00, '/uploads/sample-watches-4.jpg', 'Dark dial and stitched leather strap built for outdoors.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Leather Field Watch');
INSERT INTO products (name, category, price, img, description)
  SELECT 'DSLR Starter Kit', 'Camera', 549.00, '/uploads/sample-camera-4.jpg', 'DSLR body with two lenses, ready for beginners.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'DSLR Starter Kit');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Black Wired Mouse', 'Mouse', 9.99, '/uploads/sample-mouse-4.jpg', 'Simple plug-and-play USB mouse for any computer.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Black Wired Mouse');
INSERT INTO products (name, category, price, img, description)
  SELECT '64GB Swivel Drive', 'USB', 14.99, '/uploads/sample-usb-4.jpg', 'Swivel cover and a neck strap to keep files close.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = '64GB Swivel Drive');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Black Wireless Over-Ear', 'Headsets', 99.99, '/uploads/sample-headsets-4.jpg', 'Foldable over-ear design with deep bass.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Black Wireless Over-Ear');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Wired Remote Earbuds', 'Earbuds', 19.00, '/uploads/sample-earbuds-5.jpg', 'Classic white earbuds with a built-in remote and microphone.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Wired Remote Earbuds');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Hanging Mini Speaker', 'Speakers', 39.00, '/uploads/sample-speakers-5.jpg', 'Tiny round speaker with a leather loop to hang anywhere.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Hanging Mini Speaker');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Home Office Laptop', 'Laptops', 849.00, '/uploads/sample-laptops-5.jpg', 'Reliable everyday laptop with a comfortable keyboard.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Home Office Laptop');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Everyday Smartwatch', 'Watches', 179.00, '/uploads/sample-watches-5.jpg', 'Large digital clock, alerts and daily activity goals.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Everyday Smartwatch');
INSERT INTO products (name, category, price, img, description)
  SELECT 'DSLR with Zoom Lens', 'Camera', 1299.00, '/uploads/sample-camera-5.jpg', 'Fast focus and a wide-angle zoom for serious shooting.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'DSLR with Zoom Lens');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Compact Travel Mouse', 'Mouse', 18.99, '/uploads/sample-mouse-5.jpg', 'Small two-tone mouse that fits in any laptop bag.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Compact Travel Mouse');
INSERT INTO products (name, category, price, img, description)
  SELECT '128GB Keyring Drive', 'USB', 22.99, '/uploads/sample-usb-5.jpg', 'All-metal drive that clips onto your keys.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = '128GB Keyring Drive');
INSERT INTO products (name, category, price, img, description)
  SELECT 'Closed-Back Headphones', 'Headsets', 149.00, '/uploads/sample-headsets-5.jpg', 'Blocks outside noise for recording and focus.' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Closed-Back Headphones');
