<?php
// SMTP settings for api/lead.php (website enquiries -> info@landtrack.pk).
//
// 1. Copy this file and name the copy  landtrack-smtp.php
// 2. Put in the real password of the info@landtrack.pk mailbox.
// 3. Upload it to the folder ABOVE public_html on the hosting (not inside the website),
//    so it is never served and never ends up in GitHub.
//    (Fallback: name it smtp-config.php and put it in public_html/api/.)
//
// Hostinger email: smtp.hostinger.com, port 465 (SSL). Other hosts: use their SMTP details.

return [
  'host'   => 'smtp.hostinger.com',
  'port'   => 465,
  'secure' => 'ssl',            // 'ssl' for 465, 'tls' for 587
  'user'   => 'info@landtrack.pk',
  'pass'   => 'PUT-MAILBOX-PASSWORD-HERE',
  'from'   => 'info@landtrack.pk',
];
