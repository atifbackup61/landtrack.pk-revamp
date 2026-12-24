<?php
// Receives the JSON posted by script.js (submitData) and emails it via SMTP.
// No database — every submission just becomes an email.

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/Exception.php';
require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';

$config = require __DIR__ . '/mail-config.php';

header('Content-Type: application/json; charset=utf-8');

function reply($code, $msg) {
    http_response_code($code);
    echo json_encode(['ok' => $code === 200, 'message' => $msg]);
    exit;
}

// --- CORS / origin check ---
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!empty($config['allowed_origins'])) {
    if ($origin && !in_array($origin, $config['allowed_origins'], true)) reply(403, 'Origin not allowed.');
    if ($origin) header('Access-Control-Allow-Origin: ' . $origin);
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST');
    header('Access-Control-Allow-Headers: Content-Type');
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, 'Method not allowed.');

// --- Read & validate input ---
$raw = file_get_contents('php://input', false, null, 0, 50000); // max ~50 KB
$body = json_decode($raw, true);
if (!is_array($body) || !isset($body['data']) || !is_array($body['data'])) reply(400, 'Invalid request.');

$formName = preg_replace('/[^a-z_]/', '', strtolower($body['form'] ?? 'form'));
$data = $body['data'];

if (!empty($data['website_hp'])) reply(200, 'OK'); // honeypot: silently drop bots

$replyTo = isset($data['email']) && filter_var($data['email'], FILTER_VALIDATE_EMAIL) ? $data['email'] : null;
if ($formName === 'partnership') {
    foreach (['organization', 'organization_type', 'full_name', 'designation', 'email', 'phone', 'city'] as $k) {
        if (empty(trim((string)($data[$k] ?? '')))) reply(422, 'Please fill all required (*) fields.');
    }
    if (!$replyTo) reply(422, 'Please enter a valid business email.');
}

// --- Build email ---
function label($k) { return ucwords(str_replace('_', ' ', $k)); }
function val($v) {
    if (is_bool($v)) return $v ? 'Yes' : 'No';
    if (is_array($v)) {
        $isList = array_keys($v) === range(0, count($v) - 1);
        if ($isList) return implode(', ', array_map('val', $v));
        $parts = [];
        foreach ($v as $k => $x) $parts[] = label($k) . ': ' . val($x);
        return implode("\n", $parts);
    }
    return (string)$v;
}

$rows = '';
$text = '';
foreach ($data as $k => $v) {
    $s = val($v);
    if ($s === '') continue;
    $rows .= '<tr><td style="padding:6px 12px;border:1px solid #ddd;background:#f6f8f7;font-weight:600;vertical-align:top">'
           . htmlspecialchars(label($k)) . '</td><td style="padding:6px 12px;border:1px solid #ddd">'
           . nl2br(htmlspecialchars($s)) . '</td></tr>';
    $text .= label($k) . ': ' . $s . "\n";
}
$meta = [
    'Page'      => $body['page'] ?? '',
    'Submitted' => $body['submitted_at'] ?? date('c'),
    'IP'        => $_SERVER['REMOTE_ADDR'] ?? '',
];
foreach (($body['utm'] ?? []) as $k => $v) if (is_string($v)) $meta[$k] = $v;
$metaHtml = '';
foreach ($meta as $k => $v) {
    if ($v === '') continue;
    $metaHtml .= htmlspecialchars($k) . ': ' . htmlspecialchars((string)$v) . '<br>';
    $text .= "\n" . $k . ': ' . $v;
}

$titles = ['partnership' => 'New Partnership Inquiry', 'homebuyer' => 'New Homebuyer Lead'];
$subject = ($titles[$formName] ?? 'New Form Submission')
         . (!empty($data['organization']) ? ' — ' . $data['organization'] : (!empty($data['full_name']) ? ' — ' . $data['full_name'] : (!empty($data['name']) ? ' — ' . $data['name'] : '')));
$subject = mb_substr(preg_replace('/[\r\n]+/', ' ', $subject), 0, 150);

$html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">'
      . '<h2 style="color:#12372a">' . htmlspecialchars($subject) . '</h2>'
      . '<table style="border-collapse:collapse">' . $rows . '</table>'
      . '<p style="color:#888;font-size:12px;margin-top:16px">' . $metaHtml . '</p></div>';

// --- Send via SMTP: one separate email per recipient ---
// Each recipient gets their own copy (only their address in "To"), over one SMTP connection.
// If one address fails, the others still receive the email; failures are written to the PHP error log.
$mail = new PHPMailer(true);
$sent = 0;
try {
    $mail->isSMTP();
    $mail->Host          = $config['host'];
    $mail->Port          = (int)$config['port'];
    $mail->SMTPAuth      = true;
    $mail->Username      = $config['username'];
    $mail->Password      = $config['password'];
    $mail->SMTPSecure    = $config['secure'] === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->SMTPKeepAlive = true;
    $mail->Timeout       = 60;
    $mail->CharSet       = 'UTF-8';

    $mail->setFrom($config['from_email'], $config['from_name']);
    if ($replyTo) $mail->addReplyTo($replyTo, (string)($data['full_name'] ?? $data['name'] ?? ''));
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = $html;
    $mail->AltBody = $text;
} catch (Exception $e) {
    error_log('send.php mail setup error: ' . $mail->ErrorInfo);
    reply(500, 'Could not send your request right now. Please try again later.');
}

foreach ((array)$config['to'] as $to) {
    try {
        $mail->clearAddresses();
        $mail->addAddress($to);
        $mail->send();
        $sent++;
    } catch (Exception $e) {
        error_log('send.php mail error for ' . $to . ': ' . $mail->ErrorInfo);
        $mail->getSMTPInstance()->reset(); // clear the failed transaction so the next recipient can still be sent
    }
}
$mail->smtpClose();

if ($sent === 0) reply(500, 'Could not send your request right now. Please try again later.');
reply(200, 'Sent');
