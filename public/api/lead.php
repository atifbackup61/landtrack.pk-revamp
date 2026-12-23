<?php
// Emails each website enquiry to info@landtrack.pk.
// Called by components/LeadForm.js (alongside the Bitrix24 lead). Needs PHP on the host.

const TO_EMAIL   = 'info@landtrack.pk';
const FROM_EMAIL = 'info@landtrack.pk'; // must be an address on landtrack.pk, or many hosts drop the mail
const ALLOWED_HOSTS = ['landtrack.pk', 'www.landtrack.pk'];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function reply($code, $data) {
  http_response_code($code);
  echo json_encode($data);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'POST only']);

// Only accept posts from our own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host = strtolower(parse_url($origin, PHP_URL_HOST) ?: '');
if ($host && !in_array($host, ALLOWED_HOSTS, true)) reply(403, ['ok' => false, 'error' => 'Forbidden']);

$in = json_decode(file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($in)) reply(400, ['ok' => false, 'error' => 'Bad request']);

// Honeypot: real visitors leave this hidden field empty. Pretend success for bots.
if (!empty($in['website'])) reply(200, ['ok' => true]);

// One line, no header injection, sensible length.
function clean($v, $max = 200) {
  $v = trim(preg_replace('/[\r\n\t]+/', ' ', (string)$v));
  return mb_substr($v, 0, $max);
}

$first   = clean($in['firstName'] ?? '', 80);
$last    = clean($in['lastName'] ?? '', 80);
$email   = clean($in['email'] ?? '', 150);
$phone   = clean($in['phone'] ?? '', 40);
$help    = clean($in['help'] ?? '', 150);
$source  = clean($in['source'] ?? 'Website', 100);
$page    = clean($in['page'] ?? '', 300);
$message = mb_substr(trim((string)($in['message'] ?? '')), 0, 5000);

if ($first === '' || $last === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  reply(422, ['ok' => false, 'error' => 'Missing or invalid fields']);
}

$name = "$first $last";
$subject = 'Website enquiry: ' . ($help !== '' ? $help : $source) . " ($name)";

$body = "New enquiry from the LandTrack.pk website\n\n"
  . "Name: $name\n"
  . "Email: $email\n"
  . "Phone: $phone\n"
  . "Needs help with: " . ($help !== '' ? $help : '-') . "\n"
  . "Form: $source\n"
  . "Page: $page\n"
  . "Sent: " . date('j M Y, g:i a') . " (server time)\n\n"
  . "Message:\n" . ($message !== '' ? $message : '-') . "\n";

$headers = [
  'From: LandTrack.pk Website <' . FROM_EMAIL . '>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: LandTrack.pk',
];

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

// SMTP settings live in a file that is NOT in git (it holds the mailbox password).
// Looked for first outside the website folder, then next to this script.
function load_smtp_config() {
  foreach ([dirname(__DIR__, 2) . '/landtrack-smtp.php', __DIR__ . '/smtp-config.php'] as $f) {
    if (is_file($f)) {
      $c = include $f;
      if (is_array($c) && !empty($c['host']) && !empty($c['user']) && !empty($c['pass'])) return $c;
    }
  }
  return null;
}

// Minimal SMTP client (SSL on 465 or STARTTLS on 587) with AUTH LOGIN. No libraries needed.
function smtp_send($c, $to, $subject, $body, $headers) {
  $port = (int)($c['port'] ?? 465);
  $secure = $c['secure'] ?? ($port === 465 ? 'ssl' : 'tls');
  $from = $c['from'] ?? $c['user'];
  $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $c['host'] . ':' . $port;
  $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
  $s = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
  if (!$s) { error_log("SMTP connect failed: $errstr"); return false; }
  stream_set_timeout($s, 15);

  $read = function () use ($s) {
    $data = '';
    while (($line = fgets($s, 515)) !== false) {
      $data .= $line;
      if (strlen($line) < 4 || $line[3] === ' ') break;
    }
    return $data;
  };
  $cmd = function ($line, $expect) use ($s, $read) {
    if ($line !== null) fwrite($s, $line . "\r\n");
    $r = $read();
    if ((int)substr($r, 0, 3) !== $expect) { error_log('SMTP: ' . trim($r)); return false; }
    return true;
  };

  $ehlo = 'EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'landtrack.pk');
  $ok = $cmd(null, 220) && $cmd($ehlo, 250);
  if ($ok && $secure === 'tls') {
    $ok = $cmd('STARTTLS', 220)
      && stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)
      && $cmd($ehlo, 250);
  }
  $ok = $ok
    && $cmd('AUTH LOGIN', 334)
    && $cmd(base64_encode($c['user']), 334)
    && $cmd(base64_encode($c['pass']), 235)
    && $cmd("MAIL FROM:<$from>", 250)
    && $cmd("RCPT TO:<$to>", 250)
    && $cmd('DATA', 354);
  if ($ok) {
    $msg = implode("\r\n", array_merge($headers, [
      "To: <$to>",
      "Subject: $subject",
      'Date: ' . date('r'),
      'Message-ID: <' . bin2hex(random_bytes(12)) . '@landtrack.pk>',
    ])) . "\r\n\r\n" . preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], ["\n", "\r\n"], $body));
    $ok = $cmd($msg . "\r\n.", 250);
  }
  fwrite($s, "QUIT\r\n");
  fclose($s);
  return $ok;
}

// SMTP if a config file exists (recommended), otherwise PHP mail().
$cfg = load_smtp_config();
if ($cfg) {
  $sent = smtp_send($cfg, TO_EMAIL, $encodedSubject, $body, $headers);
  if (!$sent) error_log('LandTrack lead: SMTP send failed');
} else {
  $sent = @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);
}

reply($sent ? 200 : 500, ['ok' => (bool)$sent]);
