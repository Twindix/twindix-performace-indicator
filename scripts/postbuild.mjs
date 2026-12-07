import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

// SPA fallback, and the app shell and service worker are always re-checked so a deploy reaches open browsers.
const htaccess = `Options -MultiViews
RewriteEngine On

RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

RewriteRule ^ index.html [L]

<IfModule mod_headers.c>
    <FilesMatch "^(index\\.html|sw\\.js|registerSW\\.js|manifest\\.json)$">
        Header set Cache-Control "no-cache, must-revalidate"
    </FilesMatch>
</IfModule>
`;

writeFileSync(resolve("dist", ".htaccess"), htaccess, "utf8");
console.log("✅ .htaccess generated in dist/"); // eslint-disable-line
