const fs = require('fs');
const path = require('path');
const https = require('https');

const assets = {
  "brand_logos": {
    "logo.png": "https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw387c7af1/images/Manvayar-Crest-Mohey_Horizontal_3D_logo_Desktop.png"
  },
  "hero_banner": {
    "hero_poster.jpg": "https://manyavar.scene7.com/is/image/manyavar/RashmikaVijay%20MV%20Lyrical%20(Cut%20Horizontal%20Part)_28-02-2026-13-51-AVS?wid=1920&hei=945&fit=constrain,1&pscan=auto&fmt=pjpeg",
    "sound_close.svg": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/default/dw7b882fcc/images/close.svg"
  },
  "categories_vibe": {
    "kids.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Whats_your_vibe_Kids_D_02-12-2025-10-50?$WT_HP_Vibe%2FTrending_D$",
    "kurta.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Manyavar_Whats_your_vibe_Kurta_D_02-03-2026-08-11?$WT_HP_Vibe%2FTrending_D$",
    "stitched_suits.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Mohey_Whats_your_vibe_StitchedSuits_D_28-02-2026-10-07?$WT_HP_Vibe%2FTrending_D$",
    "accessories.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Whats_your_vibe_Accessories_D_02-12-2025-10-50?$WT_HP_Vibe%2FTrending_D$",
    "sherwani.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Manyavar_Whats_your_vibe_D_01-03-2026-08-19?$WT_HP_Vibe%2FTrending_D$",
    "indowestern.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Manyavar_Whats_your_vibe_IndoWestern_D_01-03-2026-08-19?$WT_HP_Vibe%2FTrending_D$",
    "lehenga.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Mohey_Whats_your_vibe_D_01-03-2026-08-19?$WT_HP_Vibe%2FTrending_D$",
    "jodhpuri.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Manyavar_Whats_your_vibe_Jodhpuri_D_02-03-2026-08-11?$WT_HP_Vibe%2FTrending_D$",
    "kurta_jacket.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Manyavar_Whats_your_vibe_KurtaJacket_D_28-02-2026-09-39?$WT_HP_Vibe%2FTrending_D$",
    "kurta_pyjama.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Manyavar_Whats_your_vibe_KurtaSet_D_28-02-2026-09-40?$WT_HP_Vibe%2FTrending_D$",
    "short_kurta.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Whats_your_vibe_ShortKurta_D_02-03-2026-09-25?$WT_HP_Vibe%2FTrending_D$",
    "saree.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Mohey_Whats_your_vibe_Saree_D_28-02-2026-10-08?$WT_HP_Vibe%2FTrending_D$"
  },
  "spotlight_banners": {
    "spotlight_couple.jpg": "https://manyavar.scene7.com/is/image/manyavar/Spotlight_banner_D_26-08-2025-13-30?wid=1290&hei=400",
    "spotlight_men.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_Spotlight_Banner_D_01-03-2026-08-21?wid=1290&hei=400&dpr=on,2"
  },
  "shop_occasion": {
    "haldi.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Haldi_D_28-02-2026-12-06?wid=310&hei=360",
    "mehendi.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Mehendi_D_28-02-2026-12-06?wid=310&hei=360",
    "festive.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Festive_D_19-11-2025-10-50?wid=310&hei=360",
    "cocktail.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Cocktail_D_28-02-2026-12-06?wid=310&hei=360",
    "wedding.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Wedding_D_28-02-2026-12-06?wid=310&hei=360",
    "reception.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Reception_D_28-02-2026-12-06?wid=310&hei=360",
    "engagement.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Engagement_D_28-02-2026-12-06?wid=310&hei=360",
    "sangeet.jpg": "https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Sangeet_D_28-02-2026-12-06?wid=310&hei=360"
  },
  "most_loved": {
    "product_purple_kurta.jpg": "https://manyavar.scene7.com/is/image/manyavar/SDES1371-313-PURPLE-101_23-08-2025-15-09:283x395?&dpr=on,2",
    "product_emerald_jodhpuri.jpg": "https://manyavar.scene7.com/is/image/manyavar/CTSD1440V_327_28-02-2026-14-23:283x395?&dpr=on,2",
    "product_blue_kurta.jpg": "https://manyavar.scene7.com/is/image/manyavar/SDES1446M-306-Dark+Blue-101_21-01-2021-17-19:283x395?&dpr=on,2",
    "product_beige_indowestern.jpg": "https://manyavar.scene7.com/is/image/manyavar/IWD0847-365_01-03-2026-04-32:283x395?&dpr=on,2",
    "product_bridal_lehenga.jpg": "https://manyavar.scene7.com/is/image/manyavar/LB9405_407-MAROON_28-02-2026-14-23:283x395?&dpr=on,2",
    "product_maroon_lehenga.jpg": "https://manyavar.scene7.com/is/image/manyavar/UL5109V-407-MAROON1_22-07-2025-13-30:283x395?&dpr=on,2",
    "product_cream_saree.jpg": "https://manyavar.scene7.com/is/image/manyavar/SB19168-402-CREAM-1-101_04-02-2026-11-29:283x395?&dpr=on,2",
    "product_kids_blue_kurta.jpg": "https://manyavar.scene7.com/is/image/manyavar/CDES1160-306+(4)_08-05-2025-13-49:283x395?&dpr=on,2",
    "product_kids_jacket.jpg": "https://manyavar.scene7.com/is/image/manyavar/CDJS042-302+(3)_07-05-2025-11-18:283x395?&dpr=on,2"
  },
  "kids_collection": {
    "kids_collection_banner.jpg": "https://manyavar.scene7.com/is/image/manyavar/HP_KidsCollection_D_revised_24-07-2023-08-32?$WT%5FHP%5FCollection%2FKids%5FD$"
  },
  "stylist_and_closet": {
    "video_stylist.jpg": "https://manyavar.scene7.com/is/image/manyavar/Feature%20Banner%20video%20call_D_31-07-2025-11-55?wid=650&hei=500",
    "wedding_closet.jpg": "https://manyavar.scene7.com/is/image/manyavar/Feature%20Banner%20wedding%20closet_D_31-07-2025-11-55?wid=650&hei=500"
  },
  "testimonials": {
    "testimonial_bg.jpg": "https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw89c24014/images/testimonial-background-new-desktop.jpg",
    "groom1.png": "https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw769c6962/images/testimonial-content-new-desktop1.png",
    "groom2.png": "https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw21d70db4/images/testimonial-content-new-desktop2.png",
    "groom3.png": "https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dwec26a307/images/testimonial-content-new-desktop3.png"
  },
  "footer": {
    "made_in_india.svg": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/default/dw882f85a2/images/footer-made-in-india-icon.svg",
    "quality_assured.svg": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/default/dw880764ad/images/footer-quality-icon.svg",
    "secure_payments.svg": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/default/dw3a9f9411/images/footer-secure-payment-icon.svg",
    "empowering_weavers.svg": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/default/dwae2c8188/images/footer-customer-icon.svg",
    "footer_pattern.png": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/en_US/v1778761070221/images/footerDesign.png",
    "footer_sprite.png": "https://www.manyavar.com/on/demandware.static/Sites-manyavar-int-Site/-/en_US/v1778761070221/images/result.png"
  }
};

const baseDir = path.join(__dirname, 'public', 'images');

// Ensure parent directories exist
function ensureDirectoryExistence(filePath) {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExistence(dirname);
  fs.mkdirSync(dirname);
}

// Download a single file with redirects support
function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    ensureDirectoryExistence(dest);
    const file = fs.createWriteStream(dest);

    function get(url) {
      https.get(url, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          get(response.headers.location);
          return;
        }

        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download ${url}: HTTP Status ${response.statusCode}`));
          return;
        }

        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✓ Downloaded: ${path.relative(__dirname, dest)}`);
          resolve();
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {}); // Delete the file if error
        reject(err);
      });
    }

    get(url);
  });
}

async function run() {
  console.log("Starting assets download from Manyavar.com...");
  let total = 0;
  let successCount = 0;

  for (const [folderName, items] of Object.entries(assets)) {
    for (const [fileName, url] of Object.entries(items)) {
      total++;
      const destPath = path.join(baseDir, folderName, fileName);
      try {
        await downloadFile(url, destPath);
        successCount++;
      } catch (err) {
        console.error(`✗ Error downloading ${fileName} from ${url}:`, err.message);
      }
    }
  }

  console.log(`\nAsset download complete: ${successCount}/${total} assets successfully downloaded.`);
}

run();
